import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { JSDOM } from 'jsdom'

const read = file => readFileSync(file, 'utf8')
const header = `<div class="bili-header"><div class="bili-header__bar">
<div class="left-entry"><a>首页</a></div><div class="center-search-container"><input></div>
<div class="right-entry"><button>菜单</button></div></div></div>`
const tick = () => new Promise(resolve => setImmediate(resolve))

async function fixture(t, html = header, initial = { smoothHeader: true }, {
  popup = false, defer = false, search = false, scoped = false, deferHome = false,
  url = search ? 'https://search.bilibili.com/video?keyword=test' : 'https://www.bilibili.com/',
} = {}) {
  const page = `<main class="${search ? 'search-page' : 'bili-feed4'}">${html}</main>`
  const dom = new JSDOM(popup ? read('popup.html') : page, {url, runScripts:'outside-only'})
  const { window } = dom
  t.after(() => window.close())
  // jsdom 尚不支持构造样式表。用 style 模拟加载和移除，单独检查 @scope 的生成。
  const doc = window.document
  if (scoped) window.CSSScopeRule = class {}
  doc.adoptedStyleSheets = []
  const sheets = doc.adoptedStyleSheets
  window.CSSStyleSheet.prototype.replaceSync = function (css) {
    const [marker, ...lines] = css.split('\n')
    this.cssRules = [{cssText:marker}]
    this.source = lines.join('\n')
    if (this.node) this.node.textContent = this.source
  }
  sheets.push = sheet => {
    if (!sheet.source.startsWith('@scope')) {
      sheet.node = doc.createElement('style')
      sheet.node.textContent = sheet.source
      doc.head.append(sheet.node)
    }
    return Array.prototype.push.call(sheets, sheet)
  }
  sheets.splice = (i, count) => {
    const removed = Array.prototype.splice.call(sheets, i, count)
    removed.forEach(sheet => sheet.node?.remove())
    return removed
  }
  const requests = []
  let finishHome
  window.fetch = async path => {
    requests.push(path)
    if (deferHome) await new Promise(resolve => { finishHome = resolve })
    return {ok:true, text:async () => read(path)}
  }
  const idle = new Map(), frames = new Map()
  window.requestIdleCallback = fn => { idle.set(fn, fn); return fn }
  window.cancelIdleCallback = id => idle.delete(id)
  window.requestAnimationFrame = fn => { frames.set(fn, fn); return fn }
  window.cancelAnimationFrame = id => frames.delete(id)
  const flush = queue => {
    const tasks = [...queue.values()]
    queue.clear()
    tasks.forEach(fn => fn())
  }
  const notifications = []
  let finishRead
  const snapshot = { ...initial }
  const values = { ...initial }
  function set(changes, done) {
    Object.assign(values, changes)
    const diff = Object.fromEntries(Object.entries(changes).map(([k,newValue]) => [k, { newValue }]))
    notifications.forEach(cb => cb(diff, 'sync'))
    done?.()
  }
  const manifest = JSON.parse(read('manifest.json'))
  window.chrome = { runtime: { id:'test', getManifest: () => manifest, getURL: name => name }, storage: {
    sync: { get(defaults, done) {
      finishRead = () => done({ ...defaults, ...snapshot })
      if (!defer) finishRead()
    }, set },
    onChanged: {
      addListener: fn => notifications.push(fn),
      removeListener: fn => notifications.splice(notifications.indexOf(fn), 1),
    },
  } }
  const inject = () => window.eval(read(popup ? 'popup.js' : 'content.js'))
  inject()
  await tick()
  return {
    idle, frames, flush, window, inject, values, notifications, set, finishRead, sheets, requests, finishHome, manifest,
    find: sel => window.document.querySelector(sel),
    all: sel => window.document.querySelectorAll(sel),
  }
}

// jsdom 不绘制伪元素，直接验证样式表中的选择器和声明。
function surfaceRules(window) {
  const style = window.document.adoptedStyleSheets.find(s => s.source.includes('::before')).node
  const rules = Array.from(style.sheet.cssRules).filter(r => r.selectorText?.endsWith('::before'))
  return bar => rules.filter(r => bar.matches(r.selectorText.replace('::before', '')))
    .map(r => r.style.opacity)
}

test('pinning uses CSS and preserves native input, focus and layout', async t => {
  const { window, find, inject, notifications } = await fixture(t)
  const opacity = surfaceRules(window)
  const bar = find('.bili-header__bar')
  const input = find('.center-search-container input')
  input.focus()
  input.value = 'test'
  inject()
  assert.equal(notifications.length, 1)
  assert.deepEqual(opacity(bar), ['0'])
  const writes = []
  const observer = new window.MutationObserver(records => writes.push(...records))
  observer.observe(bar, { subtree: true, childList: true, attributes: true })
  observer.observe(find('html'), { attributes: true })
  for (let i = 0; i < 100; i++) {
    const pinned = find('.bili-header').classList.toggle('bili-header--slide-down')
    window.dispatchEvent(new window.Event('scroll'))
    await tick()
    assert.deepEqual(opacity(bar), pinned ? ['0','1'] : ['0'])
    assert.equal(window.document.activeElement, input)
    assert.equal(input.value, 'test')
  }
  observer.disconnect()
  assert.equal(writes.length, 0)
  assert.doesNotMatch(read('src/content.js'), /MutationObserver|addEventListener|requestAnimationFrame|getBoundingClientRect|scrollY/)
})

test('CSS follows late menus and replacements, only on the homepage', async t => {
  const { window, find } = await fixture(t, '')
  const opacity = surfaceRules(window)
  const feed = find('main')
  feed.innerHTML = header
  const first = find('.bili-header__bar')
  assert.deepEqual(opacity(first), ['0'])
  find('.bili-header').classList.add('bili-header--slide-down')
  find('.right-entry').remove()
  assert.deepEqual(opacity(first), [])
  feed.innerHTML = header
  find('.bili-header').classList.add('bili-header--slide-down')
  assert.deepEqual(opacity(find('.bili-header__bar')), ['0','1'])
  feed.className = 'video'
  assert.deepEqual(opacity(find('.bili-header__bar')), [])
})

test('pause and resume retain original order, input, menu handlers and settings', async t => {
  const { find, all, set, sheets } = await fixture(t)
  const input = find('input')
  const btn = find('button')
  let clicks = 0
  btn.onclick = () => clicks++
  set({hideDownload:true, hideRightText:true, hideFixedChannel:true})
  for (let i=0; i<3; i++) {
    set({ enabled: false })
    assert.equal(sheets.length, 0)
    assert.deepEqual(Array.from(all('.bili-header__bar > *'), x=>x.className), ['left-entry','center-search-container','right-entry'])
    assert.equal(find('input'), input)
    set({ enabled: true })
    assert.equal(sheets.length, 4)
    find('button').click()
  }
  assert.equal(clicks, 3)
  set({ smoothHeader:false })
  assert.equal(sheets.some(sheet => sheet.source.includes('::before')), false)
  assert.ok(sheets.some(sheet => sheet.source.includes('.header-channel')))
})

test('pending sync changes win over stale initial read and removal restores defaults', async t => {
  const { sheets, set, finishRead, notifications } = await fixture(t, header, {hidePromo:false}, {defer:true})
  set({hideDownload:true})
  assert.equal(sheets.length, 0)
  finishRead()
  assert.equal(sheets.length, 1)
  assert.match(sheets[0].source, /download-entry/)
  notifications[0]({hideDownload:{}}, 'local')
  assert.equal(sheets.length, 1)
  notifications[0]({hideDownload:{}, hidePromo:{}}, 'sync')
  assert.equal(sheets.length, 1)
  assert.match(sheets[0].source, /loc-entry/)
})

test('search keeps one menu sheet and one search bar sheet independent of home settings', async t => {
  const { sheets, set, requests, inject } = await fixture(t, header, {}, {search:true, scoped:true})
  assert.equal(sheets.length, 2)
  assert.ok(sheets[0].source.startsWith('@scope (.bili-header .left-entry)'))
  set({hideFixedChannel:true, smoothHeader:true, hideDownload:true})
  assert.deepEqual(requests, [])
  assert.equal(sheets.length, 2)
  assert.match(sheets[0].source, /download-entry/)
  assert.match(sheets[0].source, /loc-entry/)
  assert.equal(sheets[0].source.match(/@scope/g).length, 1)
  set({enabled:false})
  assert.equal(sheets.length, 0)
  set({enabled:true})
  inject()
  assert.equal(sheets.length, 2)
})

test('search bar keeps native sticky state, horizontal centering and pause behavior', async t => {
  const markup = '<div class="search-layout"><div class="search-fixed-header" style="transform:translateX(-50%)"><input></div></div>'
  const { find, set, window, sheets } = await fixture(t, markup, {hidePromo:false}, {
    search:true, url:'https://search.bilibili.com/all?keyword=test',
  })
  const bar = find('.search-fixed-header')
  const style = () => window.getComputedStyle(bar)
  assert.equal(sheets.length, 1)
  assert.equal(style().translate, '0 -100%')
  assert.equal(style().marginTop, '0px')
  assert.match(style().transition, /^translate /)
  assert.match(sheets[0].source, /prefers-reduced-motion: reduce/)
  const input = find('input')
  input.focus()
  for (const pinned of [true,false,true]) {
    bar.classList.toggle('search-sticky-header', pinned)
    assert.equal(style().translate, pinned ? '0 0' : '0 -100%')
    assert.equal(style().transform, 'translateX(-50%)')
    assert.equal(window.document.activeElement, input)
  }
  set({enabled:false})
  assert.equal(sheets.length, 0)
  assert.equal(style().translate, '')
  set({enabled:true})
  assert.equal(style().translate, '0 0')
})

test('video header reuses its sheet across asynchronous menu replacement and independent switches', async t => {
  const { find, window, set, sheets } = await fixture(t, header, {}, {url:'https://www.bilibili.com/video/BV1'})
  const original = sheets[0]
  const menu = find('.left-entry')
  menu.innerHTML = '<ul class="left-entry-main"><li class="v-popover-wrap"><div><span class="loc-entry"></span></div></li>' +
    '<li class="left-entry__item"><a href="https://app.bilibili.com/">下载客户端</a></li><li>赛事</li></ul>'
  const hidden = () => Array.from(menu.querySelectorAll('li'), n => window.getComputedStyle(n).display === 'none')
  assert.deepEqual(hidden(), [true,false,false])
  set({hideDownload:true})
  assert.deepEqual(hidden(), [true,true,false])
  set({hidePromo:false})
  assert.deepEqual(hidden(), [false,true,false])
  assert.equal(sheets.length, 1)
  assert.equal(sheets[0], original)
  set({hideDownload:false})
  assert.equal(sheets.length, 0)
  assert.deepEqual(hidden(), [false,false,false])
})

test('search results keep links, popovers and focus during menu changes', async t => {
  const items = '<li class="v-popover-wrap"><span class="loc-entry">推广</span></li><li><a href="//app.bilibili.com/">下载</a></li>'
  const markup = header.replace('<a>首页</a>', items).replace('<button>菜单</button>',
    '<div class="right-entry-outside"><span class="right-entry-text">菜单</span></div>') +
    '<ul class="results">' + items + '</ul>'
  const { window, find, set } = await fixture(t, markup, {}, {search:true})
  const display = selector => window.getComputedStyle(find(selector)).display
  find('input').focus()
  set({hideDownload:true, hideRightText:true})
  assert.equal(display('.left-entry li'), 'none')
  assert.equal(display('.left-entry li:last-child'), 'none')
  assert.equal(display('.right-entry-text'), 'none')
  for (let i = 0; i < 50; i++) {
    find('.results').insertAdjacentHTML('beforeend', items)
    window.dispatchEvent(new window.Event('scroll'))
  }
  assert.notEqual(display('.results li'), 'none')
  assert.notEqual(display('.results li:last-child'), 'none')
  assert.notEqual(display('.results a'), 'none')
  assert.equal(window.document.activeElement, find('input'))
  set({enabled:false})
  assert.notEqual(display('.left-entry li:last-child'), 'none')
  assert.notEqual(display('.left-entry li'), 'none')
})

test('first wheel input and dynamic feed updates do not trigger extension work', async t => {
  const { window, sheets, set, requests, find } = await fixture(t, header + '<section></section>',
    {hideRightText:true, hideDownload:true, smoothHeader:true, hideFixedChannel:true},
    {url:'https://t.bilibili.com/', scoped:true})
  assert.deepEqual(requests, [])
  assert.equal(sheets.length, 3)
  const menus = sheets.filter(s => s.source.startsWith('@scope (.bili-header .'))
  assert.equal(menus.length, 2)
  assert.doesNotMatch(menus.map(s => s.source).join(''), /transition|animation/)
  assert.doesNotMatch(sheets.map(s => s.source).join(''), /scroll-behavior|touch-action/)
  const badge = sheets.find(s => s.source.includes('@keyframes bewly-live-sprite'))
  assert.match(badge.source, /500ms steps\(30\)/)
  assert.match(badge.source, /translateX\(-100%\)/)
  assert.equal(Object.keys(find('html').dataset).length, 0)
  const observer = new window.MutationObserver(() => {})
  observer.observe(find('html'), {attributes:true})
  observer.observe(find('.bili-header'), {subtree:true, childList:true, attributes:true})
  const before = [...sheets]
  const feed = find('section')
  for (let i = 0; i < 100; i++) {
    const wheel = new window.WheelEvent('wheel', {bubbles:true, cancelable:true, deltaY:i % 2 ? -10 : 10})
    assert.ok(feed.dispatchEvent(wheel))
    window.dispatchEvent(new window.Event('scroll'))
    feed.insertAdjacentHTML('beforeend', '<article class="v-popover-wrap"><a>动态</a></article>')
  }
  assert.deepEqual(observer.takeRecords(), [])
  observer.disconnect()
  assert.deepEqual([...sheets], before)
  set({enabled:false})
  assert.equal(sheets.length, 0)
  assert.deepEqual(requests, [])
  // 首页和搜索页允许被动观察文档滚动，在下面的测试中逐页验证作用域。
  assert.doesNotMatch(read('content.js'), /wheel|touchmove|preventDefault|MutationObserver/)
})

test('live sprite is isolated to the feed and fully reversible', async t => {
  const url = 'https://t.bilibili.com/'
  const { sheets, set, inject } = await fixture(t, '', { hidePromo:false }, {url})
  assert.equal(sheets.length, 1)
  const css = sheets[0].source
  assert.ok(css.includes('.bili-dyn-live-users .bili-dyn-live-users__item__living:empty'))
  assert.doesNotMatch(css, /url\(|background-image:/)
  set({enabled:false})
  assert.equal(sheets.length, 0)
  set({enabled:true})
  inject()
  assert.deepEqual(sheets.map(s => s.source), [css])
  for (const other of [url+'123', 'https://www.bilibili.com/', 'https://www.bilibili.com/video/BV1']) {
    const page = await fixture(t, '', {hidePromo:false}, {url:other})
    assert.equal(page.sheets.length, 0)
  }
})

test('home motion is lazy and only fetched for the actual homepage', async t => {
  for (const url of ['https://www.bilibili.com/video/BV1', 'https://www.bilibili.com/bangumi/play/', 'https://t.bilibili.com/123']) {
    const { requests, sheets } = await fixture(t, header, {smoothHeader:true, hideFixedChannel:true}, {url})
    assert.deepEqual(requests, [])
    assert.equal(sheets.length, 1)
  }
  for (const url of ['https://www.bilibili.com/?from=test','https://bilibili.com/index.html', 'https://www.bilibili.com/zh-CN/']) {
    const { requests, sheets, set } = await fixture(t, header, {hideFixedChannel:true}, {url})
    assert.deepEqual(requests, [])
    assert.equal(sheets.length, 2)
    set({smoothHeader:true})
    await tick()
    assert.deepEqual(requests, ['home.css'])
    assert.equal(sheets.length, 3)
    set({enabled:false})
    set({enabled:true})
    assert.deepEqual(requests, ['home.css'])
  }
})

test('hidden channel excludes its transition rules without rebuilding the fixed bar', async t => {
  const { sheets, set, requests } = await fixture(t, header, {smoothHeader:true, hideFixedChannel:true})
  const bar = sheets.find(s => s.source.includes('::before'))
  const channel = () => sheets.find(s => s.source.includes('.header-channel'))
  assert.ok(bar)
  assert.doesNotMatch(bar.source, /header-channel/)
  assert.match(channel().source, /display: none !important/)
  assert.doesNotMatch(channel().source, /starting-style|style\*=/)
  set({hideFixedChannel:false})
  assert.match(channel().source, /starting-style/)
  assert.doesNotMatch(channel().source, /display: none !important/)
  set({hideFixedChannel:true})
  assert.doesNotMatch(channel().source, /starting-style|style\*=/)
  assert.equal(sheets.find(s => s.source.includes('::before')), bar)
  assert.deepEqual(requests, ['home.css'])
  set({hideFixedChannel:false, smoothHeader:false})
  assert.equal(channel(), undefined)
  assert.equal(sheets.includes(bar), false)
})

test('late stylesheet response respects pause and native channel visibility', async t => {
  const { finishHome, set, sheets, find, window } = await fixture(t, header +
    '<div class="header-channel" style="display : none"></div>', {smoothHeader:true}, {deferHome:true})
  set({enabled:false})
  finishHome()
  await tick()
  assert.equal(sheets.length, 0)
  set({enabled:true})
  const channel = find('.header-channel')
  assert.equal(window.getComputedStyle(channel).display, 'none')
  assert.doesNotMatch(read('home.css'), /display:\s*flex/)
  channel.style.display = 'grid'
  assert.equal(window.getComputedStyle(channel).display, 'grid')
})

test('version replacement disposes listeners, late reads and only owned styles', async t => {
  const { inject, sheets, set, manifest, notifications, window, finishRead } = await fixture(t, header, {hideDownload:true}, {defer:true})
  const other = {source:'@scope (body) {}',cssRules:[]}
  sheets.push(other)
  const legacyRead = notifications[0]
  manifest.version = 'next-test-version'
  window.chrome.storage.sync.get = (defaults, done) => done(defaults)
  inject()
  assert.equal(notifications.length, 1)
  assert.notEqual(notifications[0], legacyRead)
  assert.equal(sheets.length, 2)
  finishRead()
  legacyRead({hideDownload:{newValue:true}}, 'sync')
  assert.equal(sheets.length, 2)
  set({enabled:false})
  assert.deepEqual([...sheets], [other])
})

test('an upgrade in a fresh script world retires old sheets and v2.1 attributes', async t => {
  const { window, find, inject, sheets } = await fixture(t, header, {})
  const old = sheets[0]
  find('html').setAttribute('data-bili-hf-motion','1')
  delete window.__BILI_HF_CONTENT__
  inject()
  assert.equal(sheets.length, 1)
  assert.notEqual(sheets[0], old)
  assert.equal(find('html').hasAttribute('data-bili-hf-motion'),false)
})

test('extension update injects the script once and skips discarded tabs', async () => {
  const manifest = JSON.parse(read('manifest.json'))
  let install
  const ids = []
  const chrome = {
    runtime: { getManifest: () => manifest, onInstalled: { addListener(fn) { install = fn } } },
    tabs: { async query({ url }) {
      assert.deepEqual(url, ['*://*.bilibili.com/*'])
      return [{id:1}, {id:2, discarded:true}, {id:3}]
    } },
    scripting: { async executeScript({target, files}) {
      assert.deepEqual(files, ['content.js'])
      ids.push(target.tabId)
      if (target.tabId === 1) throw new Error('closed tab')
    } },
  }
  runInNewContext(read('background.js'), { chrome })
  await install()
  assert.deepEqual(ids, [1,3])
})

async function commentPage(t, gap = 80) {
  const page = await fixture(t, '<div id="commentapp"><bili-comments></bili-comments></div>',
    {hidePromo:false}, {url:'https://www.bilibili.com/video/BV1'})
  const { window, find } = page
  Object.defineProperty(window.document, 'visibilityState', {value:'visible', writable:true})
  const host = find('bili-comments')
  host.attachShadow({mode:'open'}).innerHTML = '<div id="spinner-container"></div>'
  host.getBoundingClientRect = () => ({top:window.innerHeight + gap, width:700})
  return page
}

test('comment preloading briefly extends the host once and releases the temporary sheet', async t => {
  const {flush, idle, frames, sheets, set} = await commentPage(t)
  assert.equal(idle.size, 1)
  flush(idle)
  assert.match(sheets[0].source, /padding-top: 104px/)
  assert.match(sheets[0].source, /margin-bottom: -104px/)
  flush(frames)
  flush(frames)
  assert.equal(sheets.length, 0)
  set({hideDownload:true})
  assert.equal(idle.size, 0)
})

test('background video waits for foreground once and checks scroll position again', async t => {
  for (const action of ['resume', 'pause', 'scroll', 'dispose']) {
    const {window, flush, idle, sheets, set} = await commentPage(t)
    const doc = window.document
    doc.visibilityState = 'hidden'
    flush(idle)
    assert.equal(sheets.length, 0)
    assert.equal(idle.size, 0)
    if (action === 'pause') set({enabled:false})
    if (action === 'scroll') window.scrollY = 12
    if (action === 'dispose') window.__BILI_HF_CONTENT__.dispose()
    doc.visibilityState = 'visible'
    doc.dispatchEvent(new window.Event('visibilitychange'))
    assert.equal(idle.size, ['resume','scroll'].includes(action) ? 1 : 0)
    flush(idle)
    assert.equal(sheets.length, action === 'resume' ? 1 : 0)
    doc.visibilityState = 'hidden'
    doc.dispatchEvent(new window.Event('visibilitychange'))
    assert.equal(sheets.length, 0)
    assert.equal(idle.size, 0)
  }
})

test('existing comment threads skip layout even if a loading spinner remains', async t => {
  const {find, flush, idle, sheets} = await commentPage(t)
  const host = find('bili-comments')
  host.shadowRoot.innerHTML += '<bili-comment-thread-renderer></bili-comment-thread-renderer>'
  host.getBoundingClientRect = () => assert.fail('unexpected layout read')
  flush(idle)
  assert.equal(sheets.length, 0)
})

test('unrelated switches skip menu generation and paused changes apply on resume', async t => {
  const {window, sheets, set} = await fixture(t, header, {}, {search:true})
  let builds = 0
  const replace = window.String.prototype.replaceAll
  window.String.prototype.replaceAll = function (...args) {
    if (args[0] === ':scope') builds++
    return replace.apply(this, args)
  }
  set({smoothHeader:true, hideFixedChannel:true, preloadComments:false, hidePromo:true})
  assert.equal(builds, 0)
  set({hideRightText:true})
  assert.equal(builds, 1)
  set({enabled:false})
  set({hidePromo:false, hideDownload:true, hideRightText:false})
  assert.equal(builds, 1)
  assert.equal(sheets.length, 0)
  set({enabled:true})
  assert.equal(builds, 2)
  assert.equal(sheets.length, 2)
  assert.match(sheets[0].source, /download-entry/)
  assert.doesNotMatch(sheets[0].source, /loc-entry/)
})

test('nearby comments below a tall player are included through 400px', async t => {
  for (const gap of [382, 400]) {
    const {flush, idle, sheets} = await commentPage(t, gap)
    flush(idle)
    assert.ok(sheets[0].source.includes('padding-top: ' + (gap + 24) + 'px'))
  }
})

test('delayed comment mount retries at idle and has a hard limit', async t => {
  const {window, find, flush, idle, sheets, set} = await commentPage(t)
  const root = find('bili-comments').shadowRoot
  root.innerHTML = ''
  const timers = new Map()
  window.setTimeout = fn => { timers.set(fn,fn); return fn }
  window.clearTimeout = id => timers.delete(id)
  for (let i=0; i<4; i++) {
    flush(idle)
    assert.equal(timers.size, 1)
    flush(timers)
  }
  flush(idle)
  assert.equal(timers.size, 0)
  set({enabled:false})
  set({enabled:true})
  flush(idle)
  root.innerHTML = '<div id="spinner-container"></div>'
  flush(timers)
  flush(idle)
  assert.equal(sheets.length, 1)
})

test('pause, opt-out and restored scroll positions skip or cancel comment work', async t => {
  for (const gap of [-10, 401]) {
    const {flush, idle, sheets} = await commentPage(t, gap)
    flush(idle)
    assert.equal(sheets.length, 0)
  }
  const {flush, idle, frames, sheets, set, window} = await commentPage(t)
  set({preloadComments:false})
  assert.equal(idle.size, 0)
  set({preloadComments:true})
  flush(idle)
  assert.equal(frames.size, 1)
  set({enabled:false})
  assert.equal(frames.size, 0)
  assert.equal(sheets.length, 0)
  set({enabled:true})
  window.scrollY = 50
  flush(idle)
  assert.equal(sheets.length, 0)
})

test('Vue popup synchronizes six options, pause and external storage changes', async t => {
  const { find, all, values, set } = await fixture(t, '', {}, {popup:true})
  assert.equal(all('input').length,6)
  for (const key of ['hidePromo','hideRightText','hideFixedChannel','smoothHeader','hideDownload','preloadComments']) {
    const input = find('#opt-'+key.replace(/[A-Z]/g, c=>'-'+c.toLowerCase()))
    const before = input.checked
    input.click()
    await tick()
    assert.equal(values[key],!before)
  }
  find('#status-pill').click()
  await tick()
  assert.equal(all('input:disabled').length,6)
  assert.equal(values.enabled,false)
  set({enabled:true, hidePromo:true})
  await tick()
  assert.ok(find('#opt-hide-promo:checked'))
  assert.equal(all('input:disabled').length,0)
})

test('search slider retains native left, reverses in place and releases its animation on pause', async t => {
  const html = '<div class="search-layout"><div class="search-tabs"><div class="vui_tabs--navbar"><div class="vui_tabs--nav-slider vui_tabs--nav-animation" style="left:76px"></div></div></div></div>'
  const {window, find, set} = await fixture(t, html, {}, {search:true})
  const el = find('.vui_tabs--nav-slider')
  const moves = []
  let cancelled = 0, stopped = 0, reduced = false
  window.matchMedia = () => ({matches:reduced})
  el.animate = (frames, options) => {
    moves.push([frames[0].translate, options.duration, options.easing])
    return {effect:{getComputedTiming:()=>({progress:0.75})}, cancel:()=>stopped++}
  }
  function change(from, to) {
    el.style.left = to
    el.getAnimations = () => [{
      transitionProperty:'left', cancel:()=>cancelled++,
      effect:{
        getKeyframes:()=>[{left:from},{left:to}],
        getTiming:()=>({duration:350,easing:'ease',delay:0}),
        getComputedTiming:()=>({progress:0}),
      },
    }]
    el.dispatchEvent(Object.assign(new window.Event('transitionrun'), {propertyName:'left'}))
  }
  change('0px','76px')
  assert.equal(el.style.left,'76px')
  change('76px','0px')
  assert.deepEqual(moves, [['-76px',350,'ease'],['57px',350,'ease']])
  assert.equal(stopped,1)
  set({enabled:false})
  assert.equal(stopped,2)
  change('0px','76px')
  assert.equal(cancelled,2)
  set({enabled:true})
  change('auto','76px')
  assert.equal(cancelled,2)
  reduced = true
  change('76px','0px')
  assert.equal(cancelled,3)
  assert.equal(moves.length,2)
  window.__BILI_HF_CONTENT__.dispose()
  change('0px','76px')
  assert.equal(cancelled,3)
})

const moving = 'data-bili-hf-scrolling'
async function cardFixture(t, {search = false, mouse = true, url} = {}) {
  const card = href => `<div class="bili-video-card"><div class="bili-video-card__wrap">
    <a class="bili-video-card__image--link" href="${href}"><div class="bili-video-card__image">
      <div class="bili-video-card__image--wrap"><img></div><div class="bili-video-card__mask"></div>
    </div></a></div></div>`
  const content = card('//www.bilibili.com/video/BV1') + card('https://www.bilibili.com/video/BV2') +
    card('//live.bilibili.com/1') + card('https://cm.bilibili.com/cm/')
  const page = await fixture(t, search ? content : `<div class="feed2">${content}</div>`, {hidePromo:false},
    {url, search, defer:true})
  const {window, finishRead, find} = page
  const doc = window.document
  if (search) doc.body.classList.add('search-layout')
  const parent = find(search ? '.search-page' : '.feed2')
  parent.setAttribute(moving, '')
  window.matchMedia = query => ({matches: mouse && query.includes('any-hover')})
  const listeners = new Map()
  for (const target of [doc, window]) {
    const add = target.addEventListener.bind(target)
    const remove = target.removeEventListener.bind(target)
    target.addEventListener = (name, fn, options) => {
      if (name === 'scroll') listeners.set(fn, {target, options})
      add(name, fn, options)
    }
    target.removeEventListener = (name, fn, options) => {
      if (name === 'scroll') listeners.delete(fn)
      remove(name, fn, options)
    }
  }
  const timers = new Map()
  window.setTimeout = (fn, delay) => { timers.set(fn, delay); return fn }
  window.clearTimeout = fn => timers.delete(fn)
  finishRead()
  return {
    ...page, doc, parent, timers, listeners,
    scroll: () => doc.dispatchEvent(new window.Event('scroll')),
    hover: node => node.dispatchEvent(new window.MouseEvent('mouseover', {bubbles:true})),
  }
}

test('only desktop home and search lists use one passive document scroll listener', async t => {
  for (const opts of [{}, {search:true}]) {
    const {doc, listeners, parent, set, inject, window} = await cardFixture(t, opts)
    assert.equal(parent.hasAttribute(moving),false)
    inject()
    set({hidePromo:true, hideDownload:true})
    assert.equal(listeners.size,1)
    const {target, options} = [...listeners.values()][0]
    assert.equal(target,doc)
    assert.equal(options.passive,true)
    set({enabled:false})
    assert.equal(listeners.size,0)
    set({enabled:true})
    assert.equal(listeners.size,1)
    window.__BILI_HF_CONTENT__.dispose()
    assert.equal(listeners.size,0)
  }
  for (const opts of [{mouse:false}, {search:true,mouse:false}, {url:'https://t.bilibili.com/'},
    {url:'https://space.bilibili.com/1'}, {url:'https://www.bilibili.com/video/BV1'}]) {
    const {listeners, sheets} = await cardFixture(t, opts)
    assert.equal(listeners.size,0)
    assert.equal(sheets.some(sheet=>sheet.source.includes(moving)),false)
  }
  assert.doesNotMatch(read('src/cards.js'), /getBoundingClientRect|scrollY|offsetHeight|getComputedStyle/)
})

test('one marker per scroll burst, restore on pause, movement, visibility change and timeout', async t => {
  const {doc, window, parent, hover, scroll, timers, find, set} = await cardFixture(t, {search:true})
  const card = find('.bili-video-card')
  hover(card)
  card.dispatchEvent(new window.Event('scroll'))
  assert.equal(timers.size,0)
  const observer = new window.MutationObserver(()=>{})
  observer.observe(parent,{attributes:true,subtree:true})
  for (let i=0;i<100;i++) scroll()
  assert.equal(timers.size,1)
  assert.equal([...timers.values()][0],100)
  assert.equal(parent.hasAttribute(moving),true)
  assert.deepEqual(observer.takeRecords().map(x=>x.attributeName),[moving])
  doc.dispatchEvent(new window.Event('pointermove'))
  assert.equal(parent.hasAttribute(moving),false)
  scroll()
  assert.equal(parent.hasAttribute(moving),false)
  const [endBurst] = timers.keys()
  endBurst()
  assert.equal(timers.size,0)
  for (const action of ['timeout','hidden','pause','dispose']) {
    scroll()
    assert.equal(parent.hasAttribute(moving),true)
    if (action === 'timeout') [...timers.keys()][0]()
    if (action === 'hidden') doc.dispatchEvent(new window.Event('visibilitychange'))
    if (action === 'pause') set({enabled:false})
    if (action === 'dispose') window.__BILI_HF_CONTENT__.dispose()
    assert.equal(parent.hasAttribute(moving),false)
    assert.equal(timers.size,0)
    if (action === 'pause') set({enabled:true})
  }
  observer.disconnect()
})

test('scrolls starting outside cards only arm the first list reached by a stationary pointer', async t => {
  for (const search of [false,true]) {
    const {doc, parent, find, scroll, timers, window, set} = await cardFixture(t, {search})
    const image = find('img')
    const over = node => node.dispatchEvent(new window.Event('pointerover', {bubbles:true}))
    const outside = doc.body.appendChild(find('.bili-video-card').cloneNode(true))
    const observer = new window.MutationObserver(()=>{})
    observer.observe(parent,{attributes:true})
    scroll()
    over(doc.body)
    over(outside.querySelector('img'))
    assert.equal(parent.hasAttribute(moving),false)
    over(image)
    over(image)
    scroll()
    assert.equal(parent.hasAttribute(moving),true)
    assert.deepEqual(observer.takeRecords().map(x=>x.attributeName),[moving])
    const [finish] = timers.keys()
    finish()
    observer.disconnect()
    for (const action of ['move','timeout','hide','pause','dispose']) {
      scroll()
      if (action === 'move') doc.dispatchEvent(new window.Event('pointermove'))
      if (action === 'timeout') [...timers.keys()][0]()
      if (action === 'hide') doc.dispatchEvent(new window.Event('visibilitychange'))
      if (action === 'pause') set({enabled:false})
      if (action === 'dispose') window.__BILI_HF_CONTENT__.dispose()
      over(image)
      assert.equal(parent.hasAttribute(moving),false)
      if (action === 'move') [...timers.keys()][0]()
      if (action === 'pause') set({enabled:true})
      assert.equal(timers.size,0)
    }
  }
})

test('card motion preserves links, hovered covers, focused controls and non-video cards', async t => {
  for (const search of [false,true]) {
    const {all, parent, doc, hover, scroll, window, set, sheets} = await cardFixture(t, {search})
    const links = all('.bili-video-card__image--link')
    const covers = all('.bili-video-card__image--wrap')
    const hit = node => window.getComputedStyle(node).pointerEvents
    scroll()
    assert.equal(parent.hasAttribute(moving),false)
    doc.dispatchEvent(new window.Event('visibilitychange'))
    hover(all('.bili-video-card')[0])
    scroll()
    assert.equal(parent.hasAttribute(moving),true)
    assert.equal(hit(covers[0]),'none')
    assert.equal(hit(covers[1]),'none')
    assert.notEqual(hit(covers[2]),'none')
    assert.notEqual(hit(covers[3]),'none')
    for (const link of links) assert.notEqual(hit(link),'none')
    // jsdom 在 hover/focus 后仍会缓存旧 computedStyle，直接匹配生成的规则。
    const sheet = sheets.find(s=>s.source.includes(moving)).node.sheet
    const selector = [...sheet.cssRules].find(r=>r.style.getPropertyValue('pointer-events') === 'none').selectorText
    assert.equal(covers[0].matches(selector),true)
    hover(covers[0])
    assert.equal(covers[0].matches(selector),false)
    assert.equal(covers[1].matches(selector),true)
    links[1].focus()
    assert.equal(doc.activeElement,links[1])
    assert.equal(covers[1].matches(selector),false)
    assert.equal(sheets.some(s=>s.source.includes('transition-property: opacity, visibility')), !search)
    set({enabled:false})
    assert.equal(sheets.length,0)
    assert.equal(doc.activeElement,links[1])
    assert.equal(all('a')[0],links[0])
  }
})

test('only the newly exposed cover under a stationary pointer gets a hover refresh after scrolling', async t => {
  for (const search of [false,true]) {
    const {all, hover, scroll, sheets, timers} = await cardFixture(t, {search})
    const rules = sheets.find(s=>s.source.includes(moving)).node.sheet.cssRules
    const refresh = [...rules].find(r=>r.style.overflow === 'clip').selectorText
    const images = all('.bili-video-card__image')
    const covers = all('.bili-video-card__image--wrap')
    // jsdom 只将 :hover 应用于事件目标，分别模拟指针原来的卡片和滚动后露出的封面。
    hover(all('.bili-video-card')[0])
    scroll()
    hover(images[1])
    assert.equal(covers[1].matches(refresh),false)
    const [endBurst] = timers.keys()
    endBurst()
    assert.equal(covers[1].matches(refresh),true)
    assert.equal(covers[0].matches(refresh),false)
    hover(covers[1])
    assert.equal(covers[1].matches(refresh),false)
    for (const i of [2,3]) {
      hover(images[i])
      assert.equal(covers[i].matches(refresh),false)
    }
  }
})
