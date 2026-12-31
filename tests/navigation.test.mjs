import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { buildHideOriginalCss, hasActualBanner, isSiteEnabled, resolveSiteContext } from '../src/site.js'
import { defaults, normalizeSettings } from '../src/storage.js'
import { calcProgressPercent, formatDuration, normalizeImageUrl, parseDynamicItem } from '../src/api.js'
import { clampPanelToViewport } from '../src/navbar/viewport.js'

const read = file => readFileSync(file, 'utf8')
const tick = (ms = 20) => new Promise(resolve => setTimeout(resolve, ms))

async function createFixture(
  t,
  {
    popup = false,
    url = 'https://www.bilibili.com/',
    initial = {},
    initialLocal = {},
    sharedLocal,
    cookie = '',
    apiResponses = {},
  } = {},
) {
  const html = popup
    ? read('popup.html')
    : `<!doctype html><html><head></head><body><div id="biliMainHeader"><div class="bili-header"><div class="bili-header__bar">native</div><div class="bili-header__banner">banner</div></div></div><main class="bili-feed4"><div class="header-channel">sticky</div></main></body></html>`

  const dom = new JSDOM(html, { url, runScripts: 'outside-only' })
  const { window } = dom
  t.after(() => window.close())
  if (cookie) window.document.cookie = cookie

  const manifest = JSON.parse(read('manifest.json'))
  const listeners = []
  const values = { ...defaults, ...initial }
  const localStore = sharedLocal?.values ?? { bewly_search_history: ['鬼畜', '教程'], ...initialLocal }
  const localTabs = sharedLocal?.tabs ?? new Set()
  localTabs.add(listeners)
  t.after(() => localTabs.delete(listeners))
  const apiCalls = []

  window.matchMedia = () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  })

  window.requestIdleCallback = fn => setTimeout(fn, 0)
  window.cancelIdleCallback = id => clearTimeout(id)

  window.fetch = async url => {
    apiCalls.push(String(url))
    const matchKey = Object.keys(apiResponses).find(k => String(url).includes(k))
    const payload = matchKey ? apiResponses[matchKey] : { code: 0, data: {} }
    return { ok: true, status: 200, json: async () => payload }
  }

  window.chrome = {
    runtime: {
      id: 'test-ext',
      getManifest: () => manifest,
      sendMessage(msg, cb) {
        if (msg?.type === 'bewly-api') {
          apiCalls.push(msg.url)
          const matchKey = Object.keys(apiResponses).find(k => msg.url.includes(k))
          const payload = matchKey ? apiResponses[matchKey] : { code: 0, data: {} }
          setTimeout(() => cb({ ok: true, status: 200, data: payload }), 0)
          return
        }
        cb?.({ ok: false })
      },
    },
    storage: {
      sync: {
        get(_defs, cb) {
          cb({ ...values })
        },
        set(patch, cb) {
          // 模拟真实 Chrome storage 的 structuredClone 校验，防止 Vue Proxy 传入导致静默失效
          const cloned = structuredClone(patch)
          Object.assign(values, cloned)
          const diff = Object.fromEntries(
            Object.entries(cloned).map(([k, newValue]) => [k, { newValue }]),
          )
          listeners.forEach(fn => fn(diff, 'sync'))
          cb?.()
        },
      },
      local: {
        get(defs, cb) {
          cb({ ...defs, ...localStore })
        },
        set(patch, cb) {
          const cloned = structuredClone(patch)
          Object.assign(localStore, cloned)
          const diff = Object.fromEntries(
            Object.entries(cloned).map(([k, newValue]) => [k, { newValue }]),
          )
          for (const tab of localTabs) tab.forEach(fn => fn(structuredClone(diff), 'local'))
          cb?.()
        },
      },
      onChanged: {
        addListener: fn => listeners.push(fn),
        removeListener: fn => {
          const i = listeners.indexOf(fn)
          if (i >= 0) listeners.splice(i, 1)
        },
      },
    },
  }

  if (popup) {
    window.eval(read('popup.js'))
  } else {
    window.eval(read('hide.js'))
    window.eval(read('content.js'))
  }
  await tick(40)

  return {
    window,
    document: window.document,
    values,
    localStore,
    apiCalls,
    setSync(patch) {
      return new Promise(resolve => window.chrome.storage.sync.set(patch, resolve))
    },
  }
}

test('site matcher supports core sites and excludes live/member/passport/activity/iframe', () => {
  const home = resolveSiteContext(new URL('https://www.bilibili.com/'), true)
  assert.equal(home.supported, true)
  assert.equal(home.siteId, 'www')
  assert.equal(home.isHome, true)
  assert.equal(home.hasBanner, true)

  const video = resolveSiteContext(new URL('https://www.bilibili.com/video/BV1xx411c7mD'), true)
  assert.equal(video.supported, true)
  assert.equal(video.hasBanner, false)

  const space = resolveSiteContext(new URL('https://space.bilibili.com/12345'), true)
  assert.equal(space.supported, true)
  assert.equal(space.siteId, 'space')
  assert.equal(space.hasBannerImmediate, true)
  assert.equal(space.allowGlobalFixed, false, 'Space page should be excluded from global fixed')

  for (const noFixed of [
    'https://www.bilibili.com/read/cv123',
    'https://www.bilibili.com/opus/123',
    'https://www.bilibili.com/account/history',
    'https://www.bilibili.com/history',
    'https://www.bilibili.com/v/topic/detail?topic_id=1',
    'https://www.bilibili.com/watchlater/list',
  ]) {
    const res = resolveSiteContext(new URL(noFixed), true)
    assert.equal(res.supported, true)
    assert.equal(res.allowGlobalFixed, false, `Expected ${noFixed} to disable globalFixed`)
  }

  const channel = resolveSiteContext(new URL('https://www.bilibili.com/v/douga/'), true)
  assert.equal(channel.hasBannerImmediate, false)
  assert.equal(channel.hasBannerCandidate, true)

  for (const excluded of [
    'https://live.bilibili.com/1234',
    'https://member.bilibili.com/platform/home',
    'https://passport.bilibili.com/login',
    'https://www.bilibili.com/blackboard/activity-abc.html',
    'https://www.bilibili.com/festival/spring',
  ]) {
    const res = resolveSiteContext(new URL(excluded), true)
    assert.equal(res.supported, false, `Expected ${excluded} to be excluded`)
  }

  const iframeRes = resolveSiteContext(new URL('https://www.bilibili.com/'), false)
  assert.equal(iframeRes.supported, false)
  assert.equal(iframeRes.reason, 'iframe')
})

test('hide-original CSS is flat (no :has or @scope) and preserves banner vs non-banner spacing', () => {
  const homeCtx = resolveSiteContext(new URL('https://www.bilibili.com/'), true)
  const homeCss = buildHideOriginalCss(homeCtx, { height: 60, hideFixedChannel: true })
  assert.ok(!homeCss.includes(':has('), 'Must not use :has()')
  assert.ok(!homeCss.includes('@scope'), 'Must not use @scope')
  assert.ok(homeCss.includes('.bili-header__bar'))
  assert.ok(homeCss.includes('.bili-feed4 .header-channel'))
  assert.ok(!homeCss.includes('max-height: 60px'), 'Banner page should not clip #biliMainHeader banner')

  const videoCtx = resolveSiteContext(new URL('https://www.bilibili.com/video/BV123'), true)
  const videoCss = buildHideOriginalCss(videoCtx, { height: 54, hideFixedChannel: true })
  assert.ok(videoCss.includes('height: 54px !important'))
  assert.ok(!videoCss.includes('.bili-feed4 > .header-channel'))

  const msgCtx = resolveSiteContext(new URL('https://message.bilibili.com/#/reply'), true)
  const msgCss = buildHideOriginalCss(msgCtx, { height: 60 })
  assert.ok(msgCss.includes('#link-navbar-vm'))
  assert.ok(msgCss.includes('.link-top-container#tab-container'))

  const histCtx = resolveSiteContext(new URL('https://www.bilibili.com/account/history'), true)
  const histCss = buildHideOriginalCss(histCtx, { height: 54, globalFixed: true })
  assert.ok(histCss.includes('height: auto !important'))
  assert.ok(!histCss.includes('max-height: 54px'))

  const dynCtx = resolveSiteContext(new URL('https://t.bilibili.com/'), true)
  const dynCss = buildHideOriginalCss(dynCtx, { height: 54, globalFixed: true })
  assert.ok(dynCss.includes('.left-panel .adaptive-scroll .scroll-content'))
})

test('settings normalization upgrades legacy configs and keeps Evolved 4-blank layout', () => {
  const legacy = normalizeSettings({
    enabled: true,
    hidePromo: true,
    hideRightText: true,
    leftOrder: ['ranking', 'logo', 'unknown-id'],
    hiddenItems: ['game', 'bogus'],
  })
  assert.equal(legacy.hideRightText, true)
  assert.equal(legacy.itemOrder[0], 'blank1')
  assert.equal(legacy.itemOrder[1], 'ranking')
  assert.equal(legacy.itemOrder[2], 'logo')
  assert.ok(legacy.itemOrder.includes('blank2'))
  assert.ok(legacy.itemOrder.includes('blank3'))
  assert.ok(legacy.itemOrder.includes('blank4'))
  assert.ok(legacy.itemOrder.includes('search'))
  assert.ok(!legacy.itemOrder.includes('unknown-id'))
  assert.ok(legacy.hiddenItems.includes('blank1'))
  assert.ok(legacy.hiddenItems.includes('blank4'))
  assert.ok(!legacy.hiddenItems.includes('blank2'))
  assert.ok(!legacy.hiddenItems.includes('blank3'))
  assert.ok(legacy.hiddenItems.includes('game'))
  assert.ok(!legacy.hiddenItems.includes('bogus'))
  assert.equal(isSiteEnabled({ supported: true, siteId: 'www' }, legacy), true)
})

test('API formatting utilities normalize URLs, durations, and watch progress cleanly', () => {
  assert.equal(
    normalizeImageUrl('http://i0.hdslb.com/bfs/archive/abc.jpg', '@320w_200h_1c.webp'),
    'https://i0.hdslb.com/bfs/archive/abc.jpg@320w_200h_1c.webp',
  )
  assert.equal(formatDuration(65), '01:05')
  assert.equal(formatDuration(3661), '1:01:01')
  assert.equal(calcProgressPercent(-1, 100), 100)
  assert.equal(calcProgressPercent(50, 200), 25)
})

test('content script mounts isolated Shadow DOM navbar on supported sites and cleans up when paused', async t => {
  const fx = await createFixture(t, {
    url: 'https://www.bilibili.com/',
    apiResponses: {
      '/x/web-interface/nav': {
        code: 0,
        data: {
          isLogin: true,
          mid: 42,
          uname: '测试用户',
          face: 'http://i0.hdslb.com/bfs/face/test.jpg',
          money: 128,
          level_info: { current_level: 5, current_exp: 12000, next_exp: 28800 },
          vipStatus: 1,
          vip: { label: { text: '年度大会员' } },
          wallet: { bcoin_balance: 6 },
        },
      },
      '/x/msgfeed/unread': { code: 0, data: { reply: 2, at: 1, like: 0, sys_msg: 0 } },
      '/x/v2/history/toview/web': {
        code: 0,
        data: {
          list: [
            {
              aid: 1001,
              bvid: 'BV1test',
              title: '稍后再看测试视频',
              pic: 'http://i0.hdslb.com/bfs/archive/a.jpg',
              duration: 185,
              progress: 90,
              owner: { name: '测试UP' },
            },
          ],
        },
      },
    },
  })

  const host = fx.document.getElementById('bewly-header-v3-host')
  assert.ok(host, 'Navbar host should be mounted')
  assert.ok(host.shadowRoot, 'Navbar should be isolated in Shadow DOM')
  assert.ok(fx.document.querySelector('style[data-bewly-header-v3-hide]'), 'Hide-original CSS should be active')

  // Verify idle API did NOT eagerly fetch watchlater before hover
  assert.ok(fx.apiCalls.some(u => u.includes('/x/web-interface/nav')))
  assert.ok(!fx.apiCalls.some(u => u.includes('/toview/web')), 'Watchlater must be lazy-loaded on hover')

  // Quick brush over watchlater trigger (< 220ms) should NOT open or fetch
  const watchlaterLink = [...host.shadowRoot.querySelectorAll('.bh-right-trigger')].find(el =>
    el.textContent.includes('稍后再看'),
  )
  assert.ok(watchlaterLink, 'Watchlater trigger should exist')
  watchlaterLink.parentElement.dispatchEvent(new fx.window.MouseEvent('mouseenter'))
  await tick(60)
  watchlaterLink.parentElement.dispatchEvent(new fx.window.MouseEvent('mouseleave'))
  await tick(220)
  assert.ok(!fx.apiCalls.some(u => u.includes('/toview/web')), 'Quick hover must not trigger watchlater fetch')

  // Sustained hover (>= 220ms) opens panel lazily and keeps top bar transparent on banner page
  watchlaterLink.parentElement.dispatchEvent(new fx.window.MouseEvent('mouseenter'))
  await tick(270)

  assert.ok(fx.apiCalls.some(u => u.includes('/toview/web')), 'Watchlater should fetch after hover intent delay')
  assert.ok(host.shadowRoot.textContent.includes('稍后再看测试视频'))
  assert.ok(
    host.shadowRoot.querySelector('.bh-root').classList.contains('is-transparent'),
    'Transparent topbar should remain transparent while popover is open at top of banner page',
  )

  // Verify Evolved default flexible blanks: blank2 & blank3 visible around search, blank1 & blank4 hidden
  assert.equal(host.shadowRoot.querySelector('[data-blank="blank1"]'), null)
  assert.ok(host.shadowRoot.querySelector('[data-blank="blank2"]'))
  assert.ok(host.shadowRoot.querySelector('[data-blank="blank3"]'))
  assert.equal(host.shadowRoot.querySelector('[data-blank="blank4"]'), null)
  assert.equal(fx.document.getElementById('bewly-header-v3-sentinel'), null, 'Must not inject sentinel DOM')

  // Real-time item hide/reorder sync updates rendered navbar immediately (including blanks)
  await fx.setSync({
    itemOrder: defaults.itemOrder,
    hiddenItems: ['watchlater', 'blank2', 'blank4', 'game', 'mall', 'manga', 'download', 'vip'],
  })
  await tick(30)
  assert.ok(!host.shadowRoot.textContent.includes('稍后再看'), 'Hiding item should immediately remove it from navbar')
  assert.equal(host.shadowRoot.querySelector('[data-blank="blank2"]'), null, 'Hiding blank2 should remove spacer')
  assert.ok(host.shadowRoot.querySelector('[data-blank="blank1"]'), 'Showing blank1 should render spacer')

  // Pause extension -> removes Shadow DOM host and hide CSS completely
  await fx.setSync({ enabled: false })
  await tick(30)
  assert.equal(fx.document.getElementById('bewly-header-v3-host'), null)
  assert.equal(fx.document.querySelector('style[data-bewly-header-v3-hide]'), null)
})

test('content script does not touch live.bilibili.com', async t => {
  const fx = await createFixture(t, { url: 'https://live.bilibili.com/123456' })
  assert.equal(fx.document.getElementById('bewly-header-v3-host'), null)
  assert.equal(fx.document.querySelector('style[data-bewly-header-v3-hide]'), null)
  assert.equal(fx.apiCalls.length, 0)
})

test('popup renders 3 tabs and updates settings including item ordering and site toggles', async t => {
  const fx = await createFixture(t, { popup: true })

  const tabs = [...fx.document.querySelectorAll('[role="tab"]')]
  assert.equal(tabs.length, 3)

  assert.ok(!fx.document.body.textContent.includes('禁止悬停预览'))

  // Switch to items tab
  tabs[1].click()
  await tick(20)
  const moveDownBtn = fx.document.querySelector('button[aria-label="下移 弹性空白 1"]')
  assert.ok(moveDownBtn, 'Reorder button for 弹性空白 1 should render')
  moveDownBtn.click()
  await tick(20)
  assert.equal(fx.values.itemOrder[0], 'logo')
  assert.equal(fx.values.itemOrder[1], 'blank1')

  // Toggle flexible blank2 visibility (tests plain array serialization through structuredClone)
  const hideBlank2Checkbox = fx.document.querySelector('input[aria-label="显示 弹性空白 2"]')
  assert.ok(hideBlank2Checkbox)
  hideBlank2Checkbox.checked = false
  hideBlank2Checkbox.dispatchEvent(new fx.window.Event('change'))
  await tick(20)
  assert.ok(fx.values.hiddenItems.includes('blank2'))

  // Reset items restores Evolved default order & blanks
  const resetBtn = fx.document.querySelector('.reset-btn')
  resetBtn.click()
  await tick(20)
  assert.equal(fx.values.itemOrder[0], 'blank1')
  assert.ok(fx.values.hiddenItems.includes('blank1'))
  assert.ok(!fx.values.hiddenItems.includes('blank2'))
  assert.ok(!fx.values.hiddenItems.includes('blank3'))
  assert.ok(fx.values.hiddenItems.includes('blank4'))

  // Toggle status pill pauses extension
  fx.document.getElementById('status-pill').click()
  await tick(20)
  assert.equal(fx.values.enabled, false)
})

test('avatar hydrates from local cache immediately and dynamic red dot clears on click/open', async t => {
  const fx = await createFixture(t, {
    url: 'https://www.bilibili.com/',
    cookie: 'DedeUserID=42',
    initialLocal: {
      bewly_user_cache: {
        isLogin: true,
        mid: 42,
        uname: '缓存用户',
        face: 'https://i0.hdslb.com/bfs/face/cached.jpg@96w_96h_1c.webp',
      },
      bewly_dyn_baseline_42: '1000',
    },
    apiResponses: {
      '/x/web-interface/nav': {
        code: 0,
        data: {
          isLogin: true,
          mid: 42,
          uname: '缓存用户',
          face: 'https://i0.hdslb.com/bfs/face/cached.jpg',
        },
      },
      '/x/polymer/web-dynamic/v1/feed/all/update': {
        code: 0,
        data: { update_num: 5 },
      },
      '/x/polymer/web-dynamic/v1/feed/all?type=all': {
        code: 0,
        data: { update_baseline: '2000', items: [] },
      },
    },
  })

  const host = fx.document.getElementById('bewly-header-v3-host')
  const avatarImg = host.shadowRoot.querySelector('.bh-avatar-img')
  assert.ok(avatarImg, 'Cached avatar image should render immediately without showing login text')
  assert.equal(host.shadowRoot.querySelector('.bh-avatar-login'), null)

  // Dynamic red badge should show 5 from update_baseline=1000
  const dynTrigger = [...host.shadowRoot.querySelectorAll('.bh-right-trigger')].find(el =>
    el.textContent.includes('动态'),
  )
  assert.ok(dynTrigger.textContent.includes('5'), 'Dynamic unread badge should render')

  // Clicking dynamics clears badge immediately and persists new baseline 2000
  dynTrigger.addEventListener('click', e => e.preventDefault(), { once: true })
  dynTrigger.dispatchEvent(new fx.window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await tick(40)
  assert.equal(dynTrigger.querySelector('.bh-badge'), null, 'Dynamic badge should disappear after clicking')
  assert.equal(fx.localStore.bewly_dyn_baseline_42, '2000', 'Baseline should update to latest dynamic id')
})

test('viewport clamping shifts overflowing panels cleanly within viewport bounds', () => {
  const prevWindow = globalThis.window
  globalThis.window = { innerWidth: 1000 }
  try {
    const vars = {}
    const makePanel = (left, width) => ({
      style: { setProperty: (k, v) => { vars[k] = v } },
      getBoundingClientRect: () => ({ left, right: left + width, width }),
    })

    clampPanelToViewport(makePanel(720, 400), 12)
    assert.equal(vars['--bh-shift-x'], '-132px')

    clampPanelToViewport(makePanel(-40, 300), 12)
    assert.equal(vars['--bh-shift-x'], '52px')

    clampPanelToViewport(makePanel(200, 300), 12)
    assert.equal(vars['--bh-shift-x'], '0px')

    // Even if rect.width were smaller than offsetWidth, unscaled offsetWidth is respected
    clampPanelToViewport(
      {
        offsetWidth: 536,
        style: { setProperty: (k, v) => { vars[k] = v } },
        getBoundingClientRect: () => ({ left: 500, right: 1020, width: 520 }),
      },
      12,
    )
    assert.equal(vars['--bh-shift-x'], '-48px')
  } finally {
    globalThis.window = prevWindow
  }
  const css = read('src/navbar/navbar.css')
  const popInBlock = css.slice(css.indexOf('@keyframes bh-pop-in'), css.indexOf('@media (prefers-reduced-motion'))
  assert.ok(!popInBlock.includes('scale('), 'Popover animation should not use scale() that skews measurement')
})

test('channel page detects actual banner asynchronously and space page disables globalFixed', async t => {
  const spaceFx = await createFixture(t, {
    url: 'https://space.bilibili.com/42',
    initial: { globalFixed: true },
  })
  const spaceRoot = spaceFx.document.getElementById('bewly-header-v3-host').shadowRoot.querySelector('.bh-root')
  assert.ok(spaceRoot.classList.contains('is-static'), 'Space page must stay non-fixed even when globalFixed=true')
  assert.ok(spaceRoot.classList.contains('is-transparent'), 'Space page should enable transparent mode')

  const chanFx = await createFixture(t, {
    url: 'https://www.bilibili.com/v/douga/',
    initial: { transparentOnBanner: true },
  })
  const chanRoot = chanFx.document.getElementById('bewly-header-v3-host').shadowRoot.querySelector('.bh-root')
  // Fixture banner has no img/video yet -> defaults safely to solid navbar
  assert.equal(chanRoot.classList.contains('is-transparent'), false)
  assert.equal(hasActualBanner(chanFx.document), false)

  // Async banner image appears -> bounded probe detects it and activates transparent mode
  const img = chanFx.document.createElement('img')
  img.setAttribute('src', 'https://i0.hdslb.com/bfs/archive/banner.jpg')
  const wrap = chanFx.document.createElement('div')
  wrap.className = 'banner-img'
  wrap.append(img)
  chanFx.document.querySelector('.bili-header__banner').append(wrap)
  await tick(320)
  assert.equal(chanRoot.classList.contains('is-transparent'), true)
})

test('dynamics tab switching ignores stale responses and never rolls back read baseline', async t => {
  let resolveVideo
  const localStore = { bewly_dyn_baseline_42: '50' }
  const html = `<!doctype html><html><head></head><body><div id="biliMainHeader"><div class="bili-header__bar"></div></div></body></html>`
  const dom = new JSDOM(html, { url: 'https://www.bilibili.com/', runScripts: 'outside-only' })
  const { window } = dom
  t.after(() => window.close())
  window.document.cookie = 'DedeUserID=42'
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
  window.requestIdleCallback = fn => setTimeout(fn, 0)
  window.cancelIdleCallback = id => clearTimeout(id)

  window.fetch = async url => {
    const s = String(url)
    if (s.includes('/x/web-interface/nav')) {
      return { ok: true, status: 200, json: async () => ({ code: 0, data: { isLogin: true, mid: 42, uname: 'U', face: '' } }) }
    }
    if (s.includes('feed/all?type=video')) {
      const payload = await new Promise(r => { resolveVideo = r })
      return { ok: true, status: 200, json: async () => payload }
    }
    if (s.includes('feed/all?type=all')) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          code: 0,
          data: {
            update_baseline: '200',
            items: [{
              id_str: '200',
              modules: {
                module_author: { name: '综合动态作者', pub_time: '刚刚' },
                module_dynamic: { major: { archive: { bvid: 'BV1new', title: '最新综合动态标题' } } },
              },
            }],
          },
        }),
      }
    }
    return { ok: true, status: 200, json: async () => ({ code: 0, data: {} }) }
  }

  window.chrome = {
    runtime: { id: 'test-ext', getManifest: () => JSON.parse(read('manifest.json')) },
    storage: {
      sync: { get: (_d, cb) => cb({ ...defaults }), set: (_p, cb) => cb?.() },
      local: {
        get: (d, cb) => cb({ ...d, ...localStore }),
        set: (p, cb) => {
          Object.assign(localStore, structuredClone(p))
          cb?.()
        },
      },
      onChanged: { addListener() {}, removeListener() {} },
    },
  }

  window.eval(read('hide.js'))
  window.eval(read('content.js'))
  await tick(40)

  const shadow = window.document.getElementById('bewly-header-v3-host').shadowRoot
  const dynTrigger = [...shadow.querySelectorAll('.bh-right-trigger')].find(el => el.textContent.includes('动态'))
  dynTrigger.parentElement.dispatchEvent(new window.MouseEvent('mouseenter'))
  await tick(240)

  const tabs = [...shadow.querySelectorAll('.bh-panel-tab')]
  assert.deepEqual(tabs.map(el => el.textContent.trim()), ['视频动态', '综合'])
  assert.ok(tabs[0].classList.contains('is-active'), '视频动态 tab should be first and active by default')
  assert.equal(shadow.querySelector('.bh-icon-btn'), null, 'Manual refresh buttons should be removed')

  // Immediately switch to 综合 before slow 视频动态 request resolves
  tabs[1].click()
  await tick(30)
  assert.ok(shadow.textContent.includes('最新综合动态标题'))
  assert.equal(localStore.bewly_dyn_baseline_42, '200')
  assert.equal(localStore.bewly_dynamics_tab, 'all')

  // Now resolve the stale 视频动态 response with older baseline 100 -> MUST NOT roll back baseline or UI
  resolveVideo({
    code: 0,
    data: {
      update_baseline: '100',
      items: [{
        id_str: '100',
        modules: {
          module_author: { name: '旧视频作者', pub_time: '昨天' },
          module_dynamic: { major: { archive: { bvid: 'BV1stale', title: '过期视频动态' } } },
        },
      }],
    },
  })
  await tick(30)
  assert.ok(shadow.textContent.includes('最新综合动态标题'), 'Newer tab content must remain intact')
  assert.ok(!shadow.textContent.includes('过期视频动态'), 'Stale response must not overwrite newer tab')
  assert.equal(localStore.bewly_dyn_baseline_42, '200', 'Stale response must not roll back dynamic baseline')
})

test('switching favorite folder during initial load keeps loading state until latest folder resolves', async t => {
  let resolveFolderA
  let resolveFolderB
  const html = `<!doctype html><html><head></head><body><div id="biliMainHeader"><div class="bili-header__bar"></div></div></body></html>`
  const dom = new JSDOM(html, { url: 'https://www.bilibili.com/', runScripts: 'outside-only' })
  const { window } = dom
  t.after(() => window.close())
  window.document.cookie = 'DedeUserID=42'
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
  window.requestIdleCallback = fn => setTimeout(fn, 0)
  window.cancelIdleCallback = id => clearTimeout(id)

  window.fetch = async url => {
    const s = String(url)
    if (s.includes('/x/web-interface/nav')) {
      return { ok: true, status: 200, json: async () => ({ code: 0, data: { isLogin: true, mid: 42, uname: 'U', face: '' } }) }
    }
    if (s.includes('/fav/folder/created/list-all')) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          code: 0,
          data: {
            list: [
              { id: 101, title: '默认收藏夹', media_count: 1 },
              { id: 202, title: '音乐收藏', media_count: 1 },
            ],
          },
        }),
      }
    }
    if (s.includes('media_id=101')) {
      const payload = await new Promise(r => { resolveFolderA = r })
      return { ok: true, status: 200, json: async () => payload }
    }
    if (s.includes('media_id=202')) {
      const payload = await new Promise(r => { resolveFolderB = r })
      return { ok: true, status: 200, json: async () => payload }
    }
    return { ok: true, status: 200, json: async () => ({ code: 0, data: {} }) }
  }

  window.chrome = {
    runtime: { id: 'test-ext', getManifest: () => JSON.parse(read('manifest.json')) },
    storage: {
      sync: { get: (_d, cb) => cb({ ...defaults }), set: (_p, cb) => cb?.() },
      local: { get: (d, cb) => cb({ ...d }), set: (_p, cb) => cb?.() },
      onChanged: { addListener() {}, removeListener() {} },
    },
  }

  window.eval(read('hide.js'))
  window.eval(read('content.js'))
  await tick(40)

  const shadow = window.document.getElementById('bewly-header-v3-host').shadowRoot
  const favTrigger = [...shadow.querySelectorAll('.bh-right-trigger')].find(el => el.textContent.includes('收藏'))
  favTrigger.parentElement.dispatchEvent(new window.MouseEvent('mouseenter'))
  await tick(240)

  // Switch to folder 202 while folder 101 is still pending
  const folderBBtn = [...shadow.querySelectorAll('.bh-fav-folder')].find(el => el.textContent.includes('音乐收藏'))
  assert.ok(folderBBtn)
  folderBBtn.click()
  await tick(20)
  assert.ok(shadow.textContent.includes('正在加载收藏内容...'))

  // Stale folder 101 resolves -> must NOT end loading early or show folder 101's item
  resolveFolderA({
    code: 0,
    data: { medias: [{ id: 1, bvid: 'BV1a', title: '默认夹视频', duration: 60, upper: { name: 'A' } }] },
  })
  await tick(30)
  assert.ok(shadow.textContent.includes('正在加载收藏内容...'), 'Loading must stay active while folder B is pending')
  assert.ok(!shadow.textContent.includes('默认夹视频'))

  // Now folder 202 resolves -> renders folder 202's item cleanly
  resolveFolderB({
    code: 0,
    data: { medias: [{ id: 2, bvid: 'BV1b', title: '音乐夹视频', duration: 90, upper: { name: 'B' } }] },
  })
  await tick(30)
  assert.ok(shadow.textContent.includes('音乐夹视频'))
  assert.ok(!shadow.textContent.includes('正在加载收藏内容...'))
})

test('search bar isolates keyboard events from player, guards IME/repeat, and follows native arrow & empty-suggest behavior', async t => {
  const opened = []
  const fx = await createFixture(t, {
    url: 'https://www.bilibili.com/video/BV1xx411c7mD',
    apiResponses: {
      '/search/default': {
        code: 0,
        data: {
          show_name: '推荐热词',
          name: '推荐热词',
          url: '//www.bilibili.com/video/BV1default',
        },
      },
      '/web-interface/suggest': {
        code: 0,
        data: {
          code: 0,
          result: { tag: [{ value: '原神' }, { value: '原神音乐' }, { value: '原神剧情' }] },
        },
      },
    },
  })
  fx.window.open = (url, target) => {
    opened.push({ url, target })
  }

  const shadow = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const input = shadow.querySelector('.bh-search-input')
  assert.ok(input)
  assert.equal(input.getAttribute('accesskey'), 's')
  assert.equal(input.getAttribute('maxlength'), '100')

  // Track keyboard events leaking to window (where Bilibili player listens)
  const leaked = []
  fx.window.addEventListener('keydown', e => leaked.push(`down:${e.code || e.key}`))
  fx.window.addEventListener('keyup', e => leaked.push(`up:${e.code || e.key}`))

  input.dispatchEvent(new fx.window.FocusEvent('focus'))
  await tick(30)

  // Space, F, ArrowRight inside search input MUST NOT leak to window
  for (const [key, code] of [[' ', 'Space'], ['f', 'KeyF'], ['ArrowRight', 'ArrowRight']]) {
    input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key, code, bubbles: true, composed: true }))
    input.dispatchEvent(new fx.window.KeyboardEvent('keyup', { key, code, bubbles: true, composed: true }))
  }
  assert.deepEqual(leaked, [], 'Keyboard events originating inside search input must not reach window')

  // Unpaired keyup (key held before focusing search) SHOULD still reach window so player releases hold state
  input.dispatchEvent(new fx.window.KeyboardEvent('keyup', { key: 'ArrowRight', code: 'ArrowRight', bubbles: true, composed: true }))
  assert.deepEqual(leaked, ['up:ArrowRight'])

  // IME composing Enter & repeat Enter must NOT submit
  input.value = '原'
  input.dispatchEvent(new fx.window.Event('input'))
  input.dispatchEvent(new fx.window.Event('compositionstart'))
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, composed: true }))
  input.dispatchEvent(new fx.window.Event('compositionend'))
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', repeat: true, bubbles: true, composed: true }))
  assert.equal(opened.length, 0, 'IME or repeat Enter must not trigger search')

  // Wait for debounced suggestions (180ms)
  await tick(230)
  assert.ok(shadow.querySelector('.bh-suggest-list'), 'Suggestions list should render')

  // Initial ArrowUp at -1 must stay at -1 (not jump to index 1)
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowUp', code: 'ArrowUp', bubbles: true, composed: true }))
  await tick(10)
  assert.equal(input.value, '原')

  // ArrowDown backfills and stops at last item without wrapping
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown', code: 'ArrowDown', bubbles: true, composed: true }))
  await tick(10)
  assert.equal(input.value, '原神')
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown', code: 'ArrowDown', bubbles: true, composed: true }))
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown', code: 'ArrowDown', bubbles: true, composed: true }))
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown', code: 'ArrowDown', bubbles: true, composed: true }))
  await tick(10)
  assert.equal(input.value, '原神剧情', 'ArrowDown should stop at the last suggestion')

  // ArrowUp back to -1 restores original raw query
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowUp', code: 'ArrowUp', bubbles: true, composed: true }))
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowUp', code: 'ArrowUp', bubbles: true, composed: true }))
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowUp', code: 'ArrowUp', bubbles: true, composed: true }))
  await tick(10)
  assert.equal(input.value, '原', 'ArrowUp past first item should restore typed query')

  // Video page search opens in new tab (_blank) to avoid interrupting playback
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, composed: true }))
  await tick(20)
  assert.equal(opened.length, 1)
  assert.equal(opened[0].target, '_blank')
  assert.ok(opened[0].url.includes('search.bilibili.com/all?keyword='))

  // Empty Enter uses default direct URL when provided
  input.value = ''
  input.dispatchEvent(new fx.window.Event('input'))
  input.dispatchEvent(new fx.window.FocusEvent('focus'))
  input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, composed: true }))
  await tick(20)
  assert.equal(opened.length, 2)
  assert.equal(opened[1].url, 'https://www.bilibili.com/video/BV1default')
})

test('search pages keep one search box without hiding tabs, filters or results', async t => {
  const fx = await createFixture(t, { url: 'https://search.bilibili.com/all?keyword=hello%20world' })
  const { document, window, setSync } = fx
  const layout = document.createElement('div')
  layout.className = 'search-layout'
  layout.innerHTML = `
    <div class="search-header">
      <div class="search-input"><div class="search-fixed-header"><input></div></div>
      <div class="search-tabs"></div><div class="search-conditions"></div>
    </div>
    <div class="search-content"><div class="search-input"></div></div>
    <div class="search-entry-page"><div class="search-center">
      <div class="search-input-container search-input"></div>
    </div></div>`
  document.body.append(layout)
  const visible = selector => window.getComputedStyle(layout.querySelector(selector)).display !== 'none'
  const topInput = () => document.getElementById('bewly-header-v3-host')?.shadowRoot.querySelector('.bh-search-input')
  assert.equal(topInput().value, 'hello world')
  for (const globalFixed of [true, false]) {
    setSync({ globalFixed })
    await tick()
    assert.equal(visible('.search-header > .search-input'), false)
    assert.equal(visible('.search-center > .search-input'), false)
    assert.equal(window.getComputedStyle(layout.querySelector('.search-header')).paddingTop, '6px')
    for (const selector of ['.search-tabs', '.search-conditions', '.search-content', '.search-content .search-input']) {
      assert.ok(visible(selector), selector)
    }
  }
  setSync({ hiddenItems: [...defaults.hiddenItems, 'search'] })
  await tick()
  assert.ok(!topInput())
  assert.ok(visible('.search-header > .search-input'))
  assert.ok(visible('.search-center > .search-input'))
  setSync({ hiddenItems: defaults.hiddenItems })
  await tick()
  assert.ok(topInput())
  assert.equal(visible('.search-header > .search-input'), false)
  setSync({ enabledSites: ['www'] })
  await tick()
  assert.ok(!topInput())
  assert.ok(visible('.search-header > .search-input'))
})

test('search history mirrors deletes, clears and new searches across open tabs', async t => {
  const sharedLocal = { values: { bewly_search_history: ['教程', '音乐'] }, tabs: new Set() }
  const a = await createFixture(t, { sharedLocal, initial: { openInNewTab: true } })
  const b = await createFixture(t, { sharedLocal, url: 'https://www.bilibili.com/video/BV1xx411c7mD' })
  a.window.open = () => {}
  const root = fx => fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const input = fx => root(fx).querySelector('.bh-search-input')
  const labels = fx => [...root(fx).querySelectorAll('.bh-history-label')].map(el => el.textContent)
  input(a).focus()
  input(b).focus()
  await tick()
  assert.deepEqual(labels(b), ['教程', '音乐'])
  root(a).querySelector('.bh-history-del').click()
  await tick()
  assert.deepEqual(labels(b), ['音乐'])
  root(a).querySelector('.bh-text-btn').click()
  await tick()
  assert.deepEqual(labels(a), [])
  assert.deepEqual(labels(b), [])
  input(b).blur()
  input(a).value = '新搜索'
  input(a).dispatchEvent(new a.window.Event('input'))
  input(a).dispatchEvent(new a.window.KeyboardEvent('keydown', { key: 'Enter' }))
  await tick()
  input(b).focus()
  await tick()
  assert.deepEqual(labels(b), ['新搜索'])
})

test('a delayed first history read cannot undo a clear from another tab', async t => {
  const fx = await createFixture(t)
  const local = fx.window.chrome.storage.local
  const get = local.get
  let finishRead
  local.get = (defs, cb) => {
    if (!('bewly_search_history' in defs)) return get(defs, cb)
    get(defs, snapshot => { finishRead = () => cb(snapshot) })
  }
  const shadow = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  shadow.querySelector('.bh-search-input').focus()
  local.set({ bewly_search_history: [] })
  finishRead()
  await tick()
  assert.ok(shadow.querySelector('.bh-search-panel'))
  assert.equal(shadow.querySelector('.bh-history-tags'), null)
})

test('legacy settings cannot block native card previews after upgrade', async t => {
  for (const [url, cardClass] of [
    ['https://www.bilibili.com/', ''],
    ['https://search.bilibili.com/all?keyword=music', ''],
    ['https://www.bilibili.com/video/BV1xx411c7mD/', 'video-page-card-small'],
    ['https://www.bilibili.com/video/BV1xx411c7mD/', 'video-page-operator-card-small'],
  ]) {
    const { document, window } = await createFixture(t, {
      url, initial: { disableHoverPreview: true },
    })
    const card = document.createElement('div')
    card.innerHTML = cardClass
      ? `<div class="rec-list"><div class="${cardClass}"><div class="pic-box"></div></div></div>`
      : '<a href="/video/BV1xx411c7mD/"><div class="bili-video-card__image"><div class="bili-video-card__image--wrap"></div></div></a>'
    document.body.append(card)
    const layer = card.querySelector('.pic-box, .bili-video-card__image--wrap')
    let received = false
    layer.addEventListener('mouseenter', () => { received = true })
    layer.dispatchEvent(new window.MouseEvent('mouseenter'))
    assert.ok(received, url)
  }
})

test('search keeps the same panel through typing and clearing, hiding only on confirmed empty results', async t => {
  const fx = await createFixture(t)
  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const input = root.querySelector('.bh-search-input')
  const panel = () => root.querySelector('.bh-search-panel')
  const type = text => {
    input.value = text
    input.dispatchEvent(new fx.window.Event('input'))
  }
  fx.window.fetch = async url => {
    const term = new URL(url).searchParams.get('term')
    const tag = term === 'none' ? [] : [{ value: term + '推荐' }]
    return { ok: true, json: async () => ({ code: 0, data: { code: 0, result: { tag } } }) }
  }
  input.focus()
  await tick()
  const initial = panel()
  assert.ok(initial)
  for (const term of ['音', '音乐']) {
    type(term)
    await tick()
    assert.equal(panel(), initial)
    assert.equal(initial.getAttribute('aria-busy'), 'true')
    input.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
    assert.equal(input.value, term)
    await tick(200)
    assert.equal(panel(), initial)
    assert.equal(initial.textContent.trim(), term + '推荐')
  }
  type('')
  await tick()
  assert.equal(panel(), initial)
  assert.ok(initial.querySelector('.bh-history-tags'))
  type('none')
  await tick(220)
  assert.equal(panel(), null)
})

test('switching search personalization isolates requests and ignores late signed-in results', async t => {
  const fx = await createFixture(t, { url: 'https://search.bilibili.com/all?keyword=music' })
  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const calls = []
  let finish
  const slow = new Promise(resolve => { finish = resolve })
  fx.window.fetch = async (url, { credentials }) => {
    const endpoint = new URL(url).pathname.split('/').pop()
    calls.push(endpoint + ':' + credentials)
    if (endpoint === 'suggest' && credentials === 'include') await slow
    const data = { code: 0, show_name: credentials, result: { tag: [{ value: credentials }] } }
    return { ok: true, json: async () => ({ code: 0, data }) }
  }
  root.querySelector('.bh-search-input').focus()
  await tick(40)
  assert.ok(calls.includes('suggest:include'))
  await fx.setSync({ personalizedSearch: false })
  await tick(60)
  for (const key of ['default', 'square', 'suggest']) assert.ok(calls.includes(key + ':omit'), key)
  assert.equal(root.querySelector('.bh-suggest-item').textContent.trim(), 'omit')
  finish()
  await tick()
  assert.equal(root.querySelector('.bh-suggest-item').textContent.trim(), 'omit')
  assert.equal(root.querySelector('.bh-search-input').placeholder, 'omit')
})

test('prefilled searches suggest on focus, reopen after submission and clear to history', async t => {
  const fx = await createFixture(t, {
    url: 'https://search.bilibili.com/all?keyword=终末地',
    initial: { openInNewTab: true },
    apiResponses: {
      ['suggest?term=' + encodeURIComponent('终末地音乐') + '&']: { result: { tag: [{ value: '终末地音乐会' }] } },
      ['suggest?term=' + encodeURIComponent('终末地') + '&']: { result: { tag: [{ value: '终末地音乐' }] } },
    },
  })
  const opened = []
  fx.window.open = url => opened.push(url)
  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const input = root.querySelector('.bh-search-input')
  const requests = () => fx.apiCalls.filter(url => url.includes('/main/suggest'))
  const item = () => root.querySelector('.bh-suggest-item')
  assert.equal(input.value, '终末地')
  assert.equal(requests().length, 0)
  input.focus()
  input.click()
  await tick(40)
  assert.equal(requests().length, 1)
  assert.equal(item().textContent.trim(), '终末地音乐')
  item().click()
  await tick(30)
  assert.equal(opened.length, 1)
  assert.notEqual(root.activeElement, input, 'Submitting search should blur input so returning to tab keeps panel closed')
  assert.equal(root.querySelector('.bh-search-panel'), null)
  input.focus()
  input.click()
  await tick(40)
  assert.equal(item().textContent.trim(), '终末地音乐会')
  input.blur()
  await tick(5)
  assert.equal(item(), null)
  input.focus()
  await tick(40)
  assert.equal(item().textContent.trim(), '终末地音乐会')
  root.querySelector('.bh-search-clear').click()
  await tick(10)
  assert.equal(input.value, '')
  assert.ok(root.querySelector('.bh-history-tags'))
  assert.equal(item(), null)

  // Switching away to another tab or window collapses and blurs search so returning stays closed
  fx.window.dispatchEvent(new fx.window.Event('blur'))
  await tick(10)
  assert.equal(root.querySelector('.bh-search-panel'), null)
  assert.notEqual(root.activeElement, input)
})

test('profile distinguishes senior members, regular LV6 and accounts gaining experience', async t => {
  for (const [level, senior] of [[6, 1], [6, 0], [5, 0]]) {
    const fx = await createFixture(t, {
      cookie: 'DedeUserID=42',
      apiResponses: {
        '/x/web-interface/nav': { code: 0, data: {
          isLogin: true, mid: 42, uname: '测试', face: 'https://i0.hdslb.com/bfs/face/test.jpg',
          is_senior_member: senior, level_info: { current_level: level, current_exp: 100, next_exp: 200 },
        } },
      },
    })
    const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
    root.querySelector('.bh-avatar-btn').parentElement.dispatchEvent(new fx.window.MouseEvent('mouseenter'))
    await tick(250)
    const panel = root.querySelector('.bh-user-panel')
    assert.equal(panel.querySelector('.bh-level').getAttribute('aria-label'), 'LV' + level)
    assert.equal(Boolean(panel.querySelector('.bh-senior')), Boolean(senior))
    assert.equal(fx.localStore.bewly_user_cache.isSenior, Boolean(senior))
    assert.equal(Boolean(panel.querySelector('.bh-exp-box')), level < 6)
    assert.equal(panel.querySelectorAll('.bh-menu-row > svg:first-child').length, 5)
    const [services, theme] = panel.querySelectorAll('button[aria-expanded]')
    const openDrawer = '.bh-user-drawer:not([inert])'
    assert.equal(panel.querySelector(openDrawer), null)
    services.click()
    await tick(5)
    assert.equal(panel.querySelectorAll(openDrawer + ' a').length, 4)
    theme.click()
    await tick(5)
    assert.equal(panel.querySelectorAll(openDrawer + ' a').length, 0)
    panel.querySelectorAll(openDrawer + ' button')[2].click()
    await tick(10)
    assert.equal(fx.values.theme, 'dark')
    assert.equal(panel.querySelector(openDrawer), null)
  }
})

test('panel exits animate before removal and respect reduced motion', async t => {
  const fx = await createFixture(t)
  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  let finish
  fx.window.Element.prototype.animate = () => ({
    finished: new Promise(resolve => { finish = resolve }),
  })
  const toggle = el => el.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  for (const selector of ['.bh-avatar-btn', '[aria-label="消息"]', '.bh-nav-trigger:not(.bh-logo-trigger)']) {
    const trigger = root.querySelector(selector)
    toggle(trigger)
    await tick(10)
    const panel = root.querySelector('.bh-panel')
    assert.ok(panel)
    toggle(trigger)
    await tick(10)
    assert.ok(panel.isConnected && panel.inert)
    assert.equal(panel.style.pointerEvents, 'none')
    finish()
    await tick(10)
    assert.ok(!panel.isConnected)
  }
  fx.window.matchMedia = () => ({ matches: true })
  const input = root.querySelector('.bh-search-input')
  input.focus()
  await tick(10)
  assert.ok(root.querySelector('.bh-search-panel'))
  input.blur()
  await tick(10)
  assert.equal(root.querySelector('.bh-search-panel'), null)
})

test('moving between triggers starts the old exit before opening the next panel', async t => {
  const fx = await createFixture(t)
  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const message = root.querySelector('[aria-label="消息"]')
  const history = root.querySelector('[aria-label="历史"]')
  let finish
  fx.window.Element.prototype.animate = (_, options) => {
    assert.equal(options.duration, 220)
    assert.equal(options.easing, 'cubic-bezier(0.22, 0.61, 0.36, 1)')
    return { finished: new Promise(resolve => { finish = resolve }) }
  }
  message.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(10)
  const old = root.querySelector('.bh-messages-panel')
  message.parentElement.dispatchEvent(new fx.window.MouseEvent('mouseleave', { relatedTarget: history }))
  history.parentElement.dispatchEvent(new fx.window.MouseEvent('mouseenter'))
  await tick(165)
  assert.ok(old.inert)
  assert.equal(root.querySelector('.bh-feed-panel'), null)
  await tick(95)
  assert.ok(root.querySelector('.bh-feed-panel'))
  assert.ok(old.isConnected)
  finish()
  await tick(10)
  assert.ok(!old.isConnected)
  assert.ok(root.querySelector('.bh-feed-panel'))
})

test('a brief detour outside the navbar keeps the same popover alive', async t => {
  const fx = await createFixture(t)
  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const trigger = root.querySelector('[aria-label="消息"]')
  const item = trigger.parentElement
  trigger.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(10)
  const panel = root.querySelector('.bh-messages-panel')
  assert.ok(panel)
  item.dispatchEvent(new fx.window.MouseEvent('mouseleave', { relatedTarget: fx.document.body }))
  await tick(160)
  item.dispatchEvent(new fx.window.MouseEvent('mouseenter'))
  await tick(90)
  assert.equal(root.querySelector('.bh-messages-panel'), panel)
  item.dispatchEvent(new fx.window.MouseEvent('mouseleave'))
  await tick(240)
  assert.equal(root.querySelector('.bh-messages-panel'), null)
})

test('navbar triggers suppress native browser title tooltips while keeping accessible labels', async t => {
  const fx = await createFixture(t, {
    cookie: 'DedeUserID=42',
    apiResponses: {
      '/x/web-interface/nav': {
        code: 0,
        data: { isLogin: true, mid: 42, uname: 'Carleo', face: 'https://i0.hdslb.com/bfs/face/test.jpg' },
      },
    },
  })
  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const triggers = root.querySelectorAll('.bh-avatar-btn, .bh-upload-btn, .bh-right-trigger, .bh-nav-trigger')
  assert.ok(triggers.length > 0)
  for (const el of triggers) {
    assert.equal(el.hasAttribute('title'), false, `Trigger ${el.className} should not set native title tooltip`)
  }
  assert.equal(root.querySelector('.bh-avatar-btn').getAttribute('aria-label'), 'Carleo')
  assert.equal(root.querySelector('.bh-upload-btn').getAttribute('aria-label'), '投稿')
  assert.ok(root.querySelector('.bh-right-trigger[aria-label="消息"]'))

  // Profile card renders clickable avatar inside the standard fade-in popover
  root.querySelector('.bh-avatar-btn').dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(20)
  const cardAvatar = root.querySelector('.bh-user-panel .bh-user-avatar-link')
  assert.ok(cardAvatar, 'User card should render clickable avatar link inside popover')
  assert.equal(cardAvatar.getAttribute('href'), 'https://space.bilibili.com/42')
})

test('dynamics omits one-way watchlater add button while watchlater removal deduplicates and deletes cleanly', async t => {
  const fx = await createFixture(t, {
    cookie: 'DedeUserID=42',
    apiResponses: {
      '/x/web-interface/nav': {
        code: 0,
        data: { isLogin: true, mid: 42, uname: 'Carleo', face: 'https://i0.hdslb.com/bfs/face/test.jpg' },
      },
      '/x/polymer/web-dynamic/v1/feed/all': {
        code: 0,
        data: {
          update_baseline: '999',
          items: [{
            id_str: '999',
            modules: {
              module_author: { name: 'UP', pub_time: '刚刚' },
              module_dynamic: { major: { archive: { bvid: 'BV1dyn', aid: 777, title: '动态视频' } } },
            },
          }],
        },
      },
      '/x/v2/history/toview/web': {
        code: 0,
        data: {
          list: [
            { aid: 1001, bvid: 'BV1a', title: '待看视频A', owner: { name: 'UP1' } },
            { aid: 1002, bvid: 'BV1b', title: '待看视频B', owner: { name: 'UP2' } },
          ],
        },
      },
    },
  })
  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  fx.document.cookie = 'bili_jct=csrf_token_42'
  const dynTrigger = root.querySelector('[aria-label="动态"]')
  dynTrigger.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(30)
  assert.ok(root.textContent.includes('动态视频'))
  assert.equal(root.querySelector('.bh-card-action'), null, 'Dynamics cards must not render add-watchlater button')

  // Intercept watchlater delete POST to verify payload & in-flight deduplication
  const delCalls = []
  let resolveDel
  const origFetch = fx.window.fetch
  fx.window.fetch = async (url, init) => {
    if (String(url).includes('/x/v2/history/toview/del')) {
      delCalls.push({ method: init?.method, body: init?.body })
      await new Promise(resolve => { resolveDel = resolve })
      return { ok: true, status: 200, json: async () => ({ code: 0 }) }
    }
    return origFetch(url, init)
  }

  const wlTrigger = root.querySelector('[aria-label="稍后再看"]')
  wlTrigger.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(30)
  const removeBtns = root.querySelectorAll('.bh-card-action')
  assert.equal(removeBtns.length, 2)

  // Rapid double click only fires one delete request
  removeBtns[0].click()
  removeBtns[0].click()
  await tick(10)
  assert.equal(delCalls.length, 1)
  assert.equal(delCalls[0].method, 'POST')
  assert.equal(delCalls[0].body, 'aid=1001&csrf=csrf_token_42')

  resolveDel()
  await tick(20)
  assert.ok(!root.textContent.includes('待看视频A'), 'Removed video should disappear from list')
  assert.ok(root.textContent.includes('待看视频B'), 'Other watchlater items should remain')
})

test('dynamics remembers selected tab across reloads, syncs across tabs, and refreshes latest items on reopen', async t => {
  const sharedLocal = { values: {}, tabs: new Set() }
  let videoVersion = 1
  const dynApiResponses = {
    '/x/web-interface/nav': {
      code: 0,
      data: { isLogin: true, mid: 42, uname: 'Carleo', face: '' },
    },
    'feed/all?type=all': {
      code: 0,
      data: {
        update_baseline: '501',
        items: [{
          id_str: '501',
          modules: {
            module_author: { name: '图文UP', pub_time: '刚刚' },
            module_dynamic: { major: { draw: { items: [{ src: 'https://i0.hdslb.com/bfs/new_dyn/pic.jpg' }] } } },
          },
        }],
      },
    },
  }

  const tabA = await createFixture(t, { cookie: 'DedeUserID=42', sharedLocal, apiResponses: dynApiResponses })
  const tabB = await createFixture(t, { cookie: 'DedeUserID=42', sharedLocal, apiResponses: dynApiResponses })

  const hookDynamicFetch = fx => {
    const orig = fx.window.fetch
    fx.window.fetch = async (url, init) => {
      const s = String(url)
      if (s.includes('feed/all?type=video')) {
        fx.apiCalls.push(s)
        assert.ok(s.includes('features='), 'Dynamics request should pass Bilibili web features flags')
        assert.ok(s.includes('listOnlyfans'), 'Dynamics request should include listOnlyfans for charging videos')
        assert.equal(init?.cache, 'no-store', 'Dynamics fetch should bypass browser HTTP cache')
        if (videoVersion === 3) {
          return { ok: true, status: 200, json: async () => ({ code: -352, message: 'risk control', data: null }) }
        }
        return {
          ok: true,
          status: 200,
          json: async () => ({
            code: 0,
            data: {
              update_baseline: String(600 + videoVersion),
              items: [{
                id_str: String(600 + videoVersion),
                modules: {
                  module_author: { name: '视频UP', pub_time: '刚刚' },
                  module_dynamic: { major: { archive: { bvid: `BV1v${videoVersion}`, title: `视频版本${videoVersion}` } } },
                },
              }],
            },
          }),
        }
      }
      return orig(url, init)
    }
  }
  hookDynamicFetch(tabA)
  hookDynamicFetch(tabB)

  const openDyn = async fx => {
    const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
    const trigger = root.querySelector('[aria-label="动态"]')
    trigger.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
    await tick(30)
    return root
  }

  // First open defaults to 视频动态 (version 1)
  const rootA = await openDyn(tabA)
  assert.ok(rootA.textContent.includes('视频版本1'))

  // Close and reopen immediately (< 30s) -> must fetch fresh latest dynamic (version 2) instead of stale cache
  await openDyn(tabA) // toggles closed
  videoVersion = 2
  await openDyn(tabA) // reopens
  assert.ok(rootA.textContent.includes('视频版本2'), 'Reopening dynamics should immediately pull newest items')

  // Transient API error (code !== 0) on reopen must not wipe out already loaded items
  await openDyn(tabA) // close
  videoVersion = 3
  await openDyn(tabA) // reopen with API error
  assert.ok(rootA.textContent.includes('视频版本2'), 'API error should preserve existing list rather than showing empty')

  // Switch to 综合 on tabA -> persists to local storage and syncs to tabB
  const tabsA = [...rootA.querySelectorAll('.bh-panel-tab')]
  tabsA[1].click()
  await tick(30)
  assert.equal(sharedLocal.values.bewly_dynamics_tab, 'all')
  assert.ok(rootA.textContent.includes('图片动态'), 'Image-only draw dynamic should render instead of being dropped')

  // Reloading a new page (tabC) restores 综合 as active tab and loads 综合 feed directly
  const tabC = await createFixture(t, { cookie: 'DedeUserID=42', sharedLocal, apiResponses: dynApiResponses })
  hookDynamicFetch(tabC)
  const rootC = await openDyn(tabC)
  const tabsC = [...rootC.querySelectorAll('.bh-panel-tab')]
  assert.deepEqual(tabsC.map(el => el.textContent.trim()), ['视频动态', '综合'])
  assert.ok(tabsC[1].classList.contains('is-active'), 'Reloaded page should restore 综合 tab')
  assert.ok(rootC.textContent.includes('图片动态'))

  // Cross-tab sync: tabB also opens directly on 综合
  const rootB = await openDyn(tabB)
  assert.ok(rootB.querySelectorAll('.bh-panel-tab')[1].classList.contains('is-active'))
})

test('parseDynamicItem supports forwards, pgc, ugc_season, live_rcmd, draw, blocked, and reserve cards', () => {
  const cases = [
    {
      name: 'image-only draw',
      item: {
        id_str: '101',
        modules: {
          module_author: { name: '画师', pub_time: '1分钟前' },
          module_dynamic: { major: { draw: { items: [{ src: 'http://i0.hdslb.com/bfs/a.jpg' }] } } },
        },
      },
      expectTitle: '图片动态',
      expectCover: true,
    },
    {
      name: 'pgc bangumi update',
      item: {
        id_str: '102',
        modules: {
          module_author: { name: '哔哩哔哩番剧', pub_time: '2分钟前' },
          module_dynamic: { major: { pgc: { title: '第12话 完结', cover: 'https://i0.hdslb.com/bfs/p.jpg', epid: 99, badge: { text: '番剧' } } } },
        },
      },
      expectTitle: '第12话 完结',
      expectCover: true,
    },
    {
      name: 'ugc_season update',
      item: {
        id_str: '103',
        modules: {
          module_author: { name: '合集UP', pub_time: '3分钟前' },
          module_dynamic: { major: { ugc_season: { aid: 88, title: '系列第3期', cover: 'https://i0.hdslb.com/bfs/u.jpg', duration_text: '12:34' } } },
        },
      },
      expectTitle: '系列第3期',
      expectCover: true,
    },
    {
      name: 'charging-only blocked dynamic',
      item: {
        id_str: '104',
        modules: {
          module_author: { name: '充电UP', pub_time: '4分钟前' },
          module_dynamic: { major: { blocked: { blocked_type: 3, hint_message: '充电专属视频', bg_img: { img_day: 'https://i0.hdslb.com/bfs/b.jpg' } } } },
        },
      },
      expectTitle: '充电专属视频',
      expectCover: true,
    },
    {
      name: 'live_rcmd stream notification',
      item: {
        id_str: '105',
        modules: {
          module_author: { name: '主播', pub_time: '刚刚' },
          module_dynamic: {
            major: {
              live_rcmd: {
                content: JSON.stringify({ live_play_info: { title: '今晚开黑', cover: 'https://i0.hdslb.com/bfs/l.jpg', link: '//live.bilibili.com/123' } }),
              },
            },
          },
        },
      },
      expectTitle: '今晚开黑',
      expectCover: true,
    },
    {
      name: 'empty-text forward pulls original title and cover',
      item: {
        id_str: '106',
        modules: {
          module_author: { name: '转发UP', pub_time: '5分钟前' },
          module_dynamic: { desc: { text: '' } },
        },
        orig: {
          modules: {
            module_dynamic: { major: { archive: { bvid: 'BV1orig', title: '原视频标题', cover: 'https://i0.hdslb.com/bfs/o.jpg' } } },
          },
        },
      },
      expectTitle: '转发：原视频标题',
      expectCover: true,
    },
    {
      name: 'reserve additional card without major',
      item: {
        id_str: '107',
        modules: {
          module_author: { name: '预约UP', pub_ts: Math.floor(Date.now() / 1000) },
          module_dynamic: { additional: { reserve: { title: '直播预约：新品发布' } } },
        },
      },
      expectTitle: '直播预约：新品发布',
      expectCover: false,
    },
  ]

  for (const c of cases) {
    const parsed = parseDynamicItem(c.item)
    assert.ok(parsed, `Expected ${c.name} to parse instead of returning null`)
    assert.equal(parsed.title, c.expectTitle, c.name)
    assert.equal(Boolean(parsed.cover), c.expectCover, `${c.name} cover`)
    assert.ok(parsed.url.startsWith('https://'), `${c.name} url`)
    assert.ok(parsed.pubTime, `${c.name} pubTime`)
  }
  assert.equal(parseDynamicItem({ id_str: '999', visible: false }), null)
})

test('dynamics tab switching runs fade-out and fade-in transition and renders text-only dynamics cleanly', async t => {
  const animations = []
  const fx = await createFixture(t, {
    cookie: 'DedeUserID=42',
    apiResponses: {
      '/x/web-interface/nav': {
        code: 0,
        data: { isLogin: true, mid: 42, uname: 'Carleo', face: '' },
      },
      'feed/all?type=video': {
        code: 0,
        data: {
          update_baseline: '701',
          items: [{
            id_str: '701',
            modules: {
              module_author: { name: '视频UP', pub_time: '刚刚' },
              module_dynamic: { major: { archive: { bvid: 'BV1v', title: '已有视频动态' } } },
            },
          }],
        },
      },
      'feed/all?type=all': {
        code: 0,
        data: {
          update_baseline: '702',
          items: [{
            id_str: '702',
            modules: {
              module_author: { name: '文字UP', pub_time: '1分钟前' },
              module_dynamic: { desc: { text: '这是一条纯文字动态内容' } },
            },
          }],
        },
      },
    },
  })

  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  root.querySelector('[aria-label="动态"]').dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(30)
  assert.ok(root.textContent.includes('已有视频动态'))

  fx.window.Element.prototype.animate = (keyframes, options) => {
    animations.push({ keyframes, duration: options?.duration })
    return { finished: Promise.resolve() }
  }

  root.querySelectorAll('.bh-panel-tab')[1].click()
  await tick(30)
  assert.ok(animations.some(a => a.keyframes[0]?.opacity === 1 && a.keyframes[1]?.opacity === 0), 'Should fade out outgoing tab')
  assert.ok(animations.some(a => a.keyframes[0]?.opacity === 0 && a.keyframes[1]?.opacity === 1), 'Should fade in incoming tab')
  assert.ok(root.textContent.includes('这是一条纯文字动态内容'))
  assert.equal(root.querySelector('.bh-thumb-wrap'), null, 'Text-only dynamic should render without cover wrap')
  assert.ok(root.querySelector('.bh-media-card.is-text-only'), 'Text-only dynamic should apply is-text-only spacing class')
})

test('media images show loading shimmer, transition on load, and render TV/avatar fallback without broken img on error', async t => {
  const fx = await createFixture(t, {
    cookie: 'DedeUserID=42',
    apiResponses: {
      '/x/web-interface/nav': {
        code: 0,
        data: { isLogin: true, mid: 42, uname: 'Carleo', face: '' },
      },
      'feed/all?type=video': {
        code: 0,
        data: {
          update_baseline: '801',
          items: [
            {
              id_str: '801',
              modules: {
                module_author: { name: 'UP1', face: 'https://i0.hdslb.com/bfs/face/u1.jpg', pub_time: '刚刚' },
                module_dynamic: { major: { archive: { bvid: 'BV1ok', title: '正常封面视频', cover: 'https://i0.hdslb.com/bfs/archive/ok.jpg' } } },
              },
            },
            {
              id_str: '802',
              modules: {
                module_author: { name: 'UP2', face: 'https://i0.hdslb.com/bfs/face/bad.jpg', pub_time: '1分钟前' },
                module_dynamic: { major: { archive: { bvid: 'BV1bad', title: '裂图封面视频', cover: 'https://i0.hdslb.com/bfs/archive/bad.jpg' } } },
              },
            },
          ],
        },
      },
    },
  })

  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  root.querySelector('[aria-label="动态"]').dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(30)

  const thumbs = [...root.querySelectorAll('.bh-thumb-wrap .bh-media-img-box.is-thumb')]
  assert.equal(thumbs.length, 2)
  assert.ok(thumbs[0].classList.contains('is-loading'), 'Unloaded cover should start in loading shimmer state')
  assert.ok(thumbs[0].querySelector('.bh-ph-tv-svg'), 'Loading cover should display TV placeholder')
  assert.equal(thumbs[0].querySelector('img').getAttribute('alt'), '', 'Cover img should keep empty alt to avoid ugly broken text')

  // First cover loads cleanly
  thumbs[0].querySelector('img').dispatchEvent(new fx.window.Event('load'))
  await tick(10)
  assert.ok(thumbs[0].classList.contains('is-loaded'))
  assert.ok(thumbs[0].querySelector('img.is-loaded'))
  assert.equal(thumbs[0].querySelector('.bh-ph-tv-svg'), null, 'Placeholder should unmount once loaded')

  // Second cover and avatar fail to load -> raw img removed, TV/avatar fallback shown
  thumbs[1].querySelector('img').dispatchEvent(new fx.window.Event('error'))
  const avatars = [...root.querySelectorAll('.bh-media-author .bh-media-img-box.is-avatar')]
  avatars[1].querySelector('img').dispatchEvent(new fx.window.Event('error'))
  await tick(10)
  assert.ok(thumbs[1].classList.contains('is-error'))
  assert.equal(thumbs[1].querySelector('img'), null, 'Broken cover img must be removed to avoid browser broken icon')
  assert.ok(thumbs[1].querySelector('.bh-ph-tv-svg'), 'Errored cover should display TV fallback icon')
  assert.ok(avatars[1].classList.contains('is-error'))
  assert.equal(avatars[1].querySelector('img'), null)
  assert.ok(avatars[1].querySelector('.bh-ph-avatar-svg'), 'Errored avatar should display silhouette fallback')
})

test('dynamic page in-place read clears other tabs red dot permanently and beats in-flight unread races', async t => {
  const sharedLocal = { values: { bewly_dyn_baseline_42: '1000' }, tabs: new Set() }
  let serverBaseline = '1000'
  const baseNav = { code: 0, data: { isLogin: true, mid: 42, uname: 'Carleo', face: '' } }

  const makeFetch = (fx, { delayUpdate } = {}) => {
    const orig = fx.window.fetch
    fx.window.fetch = async (url, init) => {
      const s = String(url)
      if (s.includes('/x/web-interface/nav')) return { ok: true, status: 200, json: async () => baseNav }
      if (s.includes('/x/polymer/web-dynamic/v1/feed/all/update')) {
        if (delayUpdate) await delayUpdate
        const parsed = new URL(s)
        const base = parsed.searchParams.get('update_baseline') || ''
        const num = Number(serverBaseline) > Number(base) ? 4 : 0
        return { ok: true, status: 200, json: async () => ({ code: 0, data: { update_num: num } }) }
      }
      if (s.includes('/x/polymer/web-dynamic/v1/feed/all?type=all')) {
        return { ok: true, status: 200, json: async () => ({ code: 0, data: { update_baseline: serverBaseline, items: [] } }) }
      }
      return orig(url, init)
    }
  }

  // Initially server has new dynamics up to 2000 while baseline is 1000
  serverBaseline = '2000'
  const tabA = await createFixture(t, { url: 'https://www.bilibili.com/', cookie: 'DedeUserID=42', sharedLocal })
  makeFetch(tabA)

  // Open an already-loaded dynamic page tab (baseline starts at 2000 after first load, then new dynamic 3000 arrives)
  const tabDyn = await createFixture(t, { url: 'https://t.bilibili.com/', cookie: 'DedeUserID=42', sharedLocal })
  makeFetch(tabDyn)

  // New dynamic 3000 arrives -> Tab A gets red dot 4 on fresh tab
  serverBaseline = '3000'
  sharedLocal.values.bewly_dyn_baseline_42 = '2000'
  const tabOther = await createFixture(t, {
    url: 'https://www.bilibili.com/video/BV1test',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: {
      '/x/web-interface/nav': baseNav,
      '/x/polymer/web-dynamic/v1/feed/all/update': { code: 0, data: { update_num: 4 } },
      '/x/msgfeed/unread': { code: 0, data: { reply: 1, at: 0, like: 0, sys_msg: 0 } },
    },
  })
  const rootOther = tabOther.document.getElementById('bewly-header-v3-host').shadowRoot
  const dynBadgeOther = () => rootOther.querySelector('[aria-label="动态"] .bh-badge')
  assert.equal(dynBadgeOther()?.textContent.trim(), '4', 'Other tab should initially show dynamics red dot')

  // User clicks Bilibili's in-page "有新动态，点击查看" notification on already-open t.bilibili.com
  const notif = tabDyn.document.createElement('div')
  notif.className = 'bili-dyn-list-notification'
  tabDyn.document.body.append(notif)
  notif.click()
  await tick(40)

  assert.equal(sharedLocal.values.bewly_dyn_baseline_42, '3000', 'Dynamic page click should advance baseline to 3000')
  assert.equal(dynBadgeOther(), null, 'Other tab red dot should clear immediately via storage sync')

  // Hovering Messages on other tab within 45s MUST NOT resurrect cached dynamicsTotal=4
  tabOther.window.fetch = async url => {
    const s = String(url)
    if (s.includes('/x/polymer/web-dynamic/v1/feed/all/update')) {
      return { ok: true, status: 200, json: async () => ({ code: 0, data: { update_num: 0 } }) }
    }
    return { ok: true, status: 200, json: async () => ({ code: 0, data: {} }) }
  }
  rootOther.querySelector('[aria-label="消息"]').dispatchEvent(new tabOther.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(30)
  assert.equal(dynBadgeOther(), null, 'Opening messages panel must not resurrect stale dynamics red dot from unread cache')

  // In-flight race: Tab C starts unread fetch at baseline 3000 while server returns 4,
  // but baseline advances to 4000 before Tab C's response arrives -> Tab C must end with 0 red dot
  let releaseRace
  let dynamicRaceStarted = false
  const raceGate = new Promise(resolve => { releaseRace = resolve })
  const tabRace = await createFixture(t, {
    url: 'https://www.bilibili.com/',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: { '/x/web-interface/nav': baseNav },
  })
  const origRaceFetch = tabRace.window.fetch
  tabRace.window.fetch = async (url, init) => {
    const s = String(url)
    if (s.includes('/x/polymer/web-dynamic/v1/feed/all/update')) {
      dynamicRaceStarted = true
      await raceGate
      return { ok: true, status: 200, json: async () => ({ code: 0, data: { update_num: 4 } }) }
    }
    return origRaceFetch(url, init)
  }
  // Force dynamic unread fetch on tabRace via visibility return after clearing its dynamic cache
  tabRace.window.chrome.storage.local.set({ bewly_dyn_baseline_42: '3000' })
  await tick(10)
  const rootRace = tabRace.document.getElementById('bewly-header-v3-host').shadowRoot
  Object.defineProperty(tabRace.document, 'hidden', { configurable: true, value: false })
  tabRace.document.dispatchEvent(new tabRace.window.Event('visibilitychange'))
  await tick(15)
  assert.equal(dynamicRaceStarted, true, 'Visibility return should start dynamic unread request after cache clear')
  // Another tab advances baseline to 4000 while tabRace's unread request is still in flight
  tabDyn.window.chrome.storage.local.set({ bewly_dyn_baseline_42: '4000' })
  await tick(10)
  releaseRace()
  await tick(30)
  assert.equal(rootRace.querySelector('[aria-label="动态"] .bh-badge'), null, 'Stale in-flight unread response must not restore red dot after baseline advanced')
})

test('video tab clears only seen videos, keeps dot on all-tab for unseen posts, and syncs native bp_t_offset cookie', async t => {
  const sharedLocal = { values: { bewly_dyn_baseline_42: '1000' }, tabs: new Set() }
  const makeApi = () => ({
    '/x/web-interface/nav': {
      code: 0,
      data: { isLogin: true, mid: 42, uname: 'Carleo', face: '' },
    },
    'feed/all?type=video': {
      code: 0,
      data: {
        update_baseline: '2000',
        items: [{
          id_str: '2000',
          modules: {
            module_author: { name: '视频UP', pub_time: '刚刚' },
            module_dynamic: { major: { archive: { bvid: 'BV1v', title: '最新视频' } } },
          },
        }],
      },
    },
    'feed/all?type=all': {
      code: 0,
      data: {
        update_baseline: '3000',
        items: [{
          id_str: '3000',
          modules: {
            module_author: { name: '图文UP', pub_time: '刚刚' },
            module_dynamic: { desc: { text: '最新图文动态' } },
          },
        }],
      },
    },
  })

  const hookDynamicUpdate = fx => {
    const orig = fx.window.fetch
    fx.window.fetch = async (url, init) => {
      const s = String(url)
      if (s.includes('/x/polymer/web-dynamic/v1/feed/all/update')) {
        const base = Number(new URL(s).searchParams.get('update_baseline') || '0')
        const count = base < 2000 ? 2 : base < 3000 ? 1 : 0
        return { ok: true, status: 200, json: async () => ({ code: 0, data: { update_num: count } }) }
      }
      return orig(url, init)
    }
  }

  // Override fetch immediately via custom apiResponses for initial load: baseline 1000 -> 2 unread (video 2000 + text 3000)
  const fx = await createFixture(t, {
    url: 'https://www.bilibili.com/',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: { ...makeApi(), '/x/polymer/web-dynamic/v1/feed/all/update': { code: 0, data: { update_num: 2 } } },
  })
  const peer = await createFixture(t, {
    url: 'https://www.bilibili.com/video/BV1peer',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: { ...makeApi(), '/x/polymer/web-dynamic/v1/feed/all/update': { code: 0, data: { update_num: 2 } } },
  })
  hookDynamicUpdate(fx)
  hookDynamicUpdate(peer)

  const root = fx.document.getElementById('bewly-header-v3-host').shadowRoot
  const peerRoot = peer.document.getElementById('bewly-header-v3-host').shadowRoot
  const dynTrigger = root.querySelector('[aria-label="动态"]')
  assert.equal(dynTrigger.querySelector('.bh-badge')?.textContent.trim(), '2')
  assert.equal(peerRoot.querySelector('[aria-label="动态"] .bh-badge')?.textContent.trim(), '2')

  // Opening dynamics on 视频动态 sees video 2000 -> baseline advances to 2000, unread drops 2 -> 1, and 综合 tab shows red dot
  dynTrigger.dispatchEvent(new fx.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(40)
  assert.equal(sharedLocal.values.bewly_dyn_baseline_42, '2000', 'Video tab should only advance baseline to seen video 2000')
  assert.equal(dynTrigger.querySelector('.bh-badge')?.textContent.trim(), '1', 'Unseen non-video dynamic should keep red dot at 1')
  assert.equal(peerRoot.querySelector('[aria-label="动态"] .bh-badge')?.textContent.trim(), '1', 'Peer tab should sync remaining unread count 1')
  assert.ok(root.querySelector('.bh-panel-tab .bh-tab-dot'), '综合 tab should show small red dot for unseen non-video dynamic')
  assert.ok(fx.document.cookie.includes('bp_t_offset_42=2000'), 'Should mirror seen baseline to native bp_t_offset cookie')

  // Clicking 综合 sees text dynamic 3000 -> baseline advances to 3000, dot and topbar badge clear across all tabs
  root.querySelectorAll('.bh-panel-tab')[1].click()
  await tick(40)
  assert.equal(sharedLocal.values.bewly_dyn_baseline_42, '3000')
  assert.equal(dynTrigger.querySelector('.bh-badge'), null)
  assert.equal(peerRoot.querySelector('[aria-label="动态"] .bh-badge'), null)
  assert.equal(root.querySelector('.bh-panel-tab .bh-tab-dot'), null)
  assert.ok(fx.document.cookie.includes('bp_t_offset_42=3000'))

  // If Bilibili native page later advances bp_t_offset_42=4500 in cookie, returning to tab syncs it to storage immediately
  Object.defineProperty(fx.document, 'hidden', { configurable: true, value: false })
  fx.document.cookie = 'bp_t_offset_42=4500; path=/; domain=.bilibili.com'
  fx.document.dispatchEvent(new fx.window.Event('visibilitychange'))
  await tick(30)
  assert.equal(sharedLocal.values.bewly_dyn_baseline_42, '4500', 'Visibility return should pick up newer native bp_t_offset cookie')
})

test('messages red dot force-refreshes on open/visibility/message-page activity, syncs across tabs, and follows native click behavior', async t => {
  const sharedLocal = { values: {}, tabs: new Set() }
  const baseNav = { code: 0, data: { isLogin: true, mid: 42, uname: 'Carleo', face: '' } }
  let serverFeed = { reply: 2, at: 1, like: 0, sys_msg: 0 }
  let serverWhisper = { follow_unread: 1, unfollow_unread: 0 }
  let failWhisper = false
  const fetchCaches = []

  const attachDynamicMessageApi = fx => {
    const origFetch = fx.window.fetch
    fx.window.fetch = async (url, init) => {
      const s = String(url)
      if (s.includes('/x/msgfeed/unread')) {
        fetchCaches.push(init?.cache)
        return { ok: true, status: 200, json: async () => ({ code: 0, data: { ...serverFeed } }) }
      }
      if (s.includes('/session_svr/single_unread')) {
        fetchCaches.push(init?.cache)
        if (failWhisper) throw new Error('network error')
        return { ok: true, status: 200, json: async () => ({ code: 0, data: { ...serverWhisper } }) }
      }
      return origFetch(url, init)
    }
    const origSendMessage = fx.window.chrome.runtime.sendMessage
    fx.window.chrome.runtime.sendMessage = (msg, cb) => {
      if (msg?.type === 'bewly-api' && String(msg.url).includes('/session_svr/single_unread') && failWhisper) {
        setTimeout(() => cb({ ok: false, status: 0, error: 'network error' }), 0)
        return
      }
      return origSendMessage(msg, cb)
    }
  }

  const initialResponses = {
    '/x/web-interface/nav': baseNav,
    '/x/msgfeed/unread': { code: 0, data: { ...serverFeed } },
    '/session_svr/single_unread': { code: 0, data: { ...serverWhisper } },
  }

  const tabHome = await createFixture(t, {
    url: 'https://www.bilibili.com/',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: initialResponses,
  })
  const tabDyn = await createFixture(t, {
    url: 'https://t.bilibili.com/',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: initialResponses,
  })
  attachDynamicMessageApi(tabHome)
  attachDynamicMessageApi(tabDyn)

  const homeRoot = tabHome.document.getElementById('bewly-header-v3-host').shadowRoot
  const dynRoot = tabDyn.document.getElementById('bewly-header-v3-host').shadowRoot
  const msgBadge = root => root.querySelector('[aria-label="消息"] .bh-badge')?.textContent.trim() ?? null

  assert.equal(msgBadge(homeRoot), '4', 'Home tab should show total unread messages (2+1+1)')
  assert.equal(msgBadge(dynRoot), '4', 'Dynamic page tab should also show total unread messages')

  // Server clears reply (4 -> 2). Opening messages panel on tabHome bypasses 45s cache, uses no-store, and broadcasts to tabDyn
  serverFeed = { reply: 0, at: 1, like: 0, sys_msg: 0 }
  homeRoot.querySelector('[aria-label="消息"]').dispatchEvent(new tabHome.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(40)
  assert.equal(msgBadge(homeRoot), '2', 'Opening messages panel should force-refresh unread count')
  assert.equal(msgBadge(dynRoot), '2', 'Other open tabs should sync updated message count via storage')
  assert.ok(fetchCaches.every(c => c === 'no-store'), 'Message unread API requests should bypass HTTP cache with no-store')

  // Clicking "@ 我的" optimistically clears only "at" (2 -> 1) and syncs across tabs; clicking "我的消息" keeps dm intact
  const menuRows = [...homeRoot.querySelectorAll('.bh-messages-panel .bh-menu-row')]
  const atRow = menuRows.find(el => el.textContent.includes('@ 我的'))
  const dmRow = menuRows.find(el => el.textContent.includes('我的消息'))
  atRow.addEventListener('click', e => e.preventDefault(), { once: true })
  atRow.dispatchEvent(new tabHome.window.MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }))
  await tick(30)
  assert.equal(msgBadge(homeRoot), '1', 'Clicking @ 我的 should clear its own unread optimistically while preserving dm')
  assert.equal(msgBadge(dynRoot), '1', 'Optimistic category clear should propagate to other tabs')

  dmRow.addEventListener('click', e => e.preventDefault(), { once: true })
  dmRow.dispatchEvent(new tabHome.window.MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }))
  await tick(20)
  assert.equal(msgBadge(homeRoot), '1', 'Clicking 我的消息 must not blindly clear unread private messages')

  // Returning to dynamic page (visibilitychange) still force-refreshes messages instead of returning early
  serverFeed = { reply: 0, at: 0, like: 0, sys_msg: 0 }
  serverWhisper = { follow_unread: 3, unfollow_unread: 0 }
  Object.defineProperty(tabDyn.document, 'hidden', { configurable: true, value: false })
  tabDyn.document.dispatchEvent(new tabDyn.window.Event('visibilitychange'))
  await tick(40)
  assert.equal(msgBadge(dynRoot), '3', 'Visibility return on t.bilibili.com must refresh messages')
  assert.equal(msgBadge(homeRoot), '3', 'Refreshed count from dynamic tab should sync to home tab')

  // Partial API failure (whisper fails) preserves existing dm count instead of wiping badge to 0
  failWhisper = true
  Object.defineProperty(tabHome.document, 'hidden', { configurable: true, value: false })
  tabHome.document.dispatchEvent(new tabHome.window.Event('visibilitychange'))
  await tick(40)
  assert.equal(msgBadge(homeRoot), '3', 'Single API failure must preserve previous dm count rather than resetting to 0')
  failWhisper = false

  // Message center tab: clicking a conversation refreshes unread after debounce and clears all tabs
  const tabMsg = await createFixture(t, {
    url: 'https://message.bilibili.com/#/whisper',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: {
      '/x/web-interface/nav': baseNav,
      '/x/msgfeed/unread': { code: 0, data: { ...serverFeed } },
      '/session_svr/single_unread': { code: 0, data: { ...serverWhisper } },
    },
  })
  attachDynamicMessageApi(tabMsg)
  Object.defineProperty(tabMsg.document, 'hidden', { configurable: true, value: false })
  const msgRoot = tabMsg.document.getElementById('bewly-header-v3-host').shadowRoot
  assert.equal(msgBadge(msgRoot), '3')

  // User switches route inside message.bilibili.com (#/whisper -> #/reply) -> server updates count 3 -> 1
  serverWhisper = { follow_unread: 1, unfollow_unread: 0 }
  tabMsg.window.dispatchEvent(new tabMsg.window.HashChangeEvent('hashchange'))
  await tick(900)
  assert.equal(msgBadge(msgRoot), '1', 'Message page hashchange should refresh unread count')
  assert.equal(msgBadge(homeRoot), '1', 'Updated message badge on message.bilibili.com should sync to home tab')

  // User clicks a conversation inside message.bilibili.com -> server marks whisper read
  serverWhisper = { follow_unread: 0, unfollow_unread: 0 }
  const sessionItem = tabMsg.document.createElement('div')
  sessionItem.className = 'list-item'
  tabMsg.document.body.append(sessionItem)
  sessionItem.click()
  await tick(900)
  assert.equal(msgBadge(msgRoot), null, 'Message page interaction should refresh and clear badge')
  assert.equal(msgBadge(homeRoot), null, 'Cleared message badge on message.bilibili.com should sync to home tab')
  assert.equal(msgBadge(dynRoot), null, 'Cleared message badge on message.bilibili.com should sync to dynamic tab')
})

test('messages unread guards against stale in-flight responses and shows login prompt when signed out', async t => {
  const sharedLocal = { values: {}, tabs: new Set() }
  const baseNav = { code: 0, data: { isLogin: true, mid: 42, uname: 'Carleo', face: '' } }
  let releaseSlowMsg
  const slowMsgGate = new Promise(resolve => { releaseSlowMsg = resolve })

  const tabA = await createFixture(t, {
    url: 'https://www.bilibili.com/',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: {
      '/x/web-interface/nav': baseNav,
      '/x/msgfeed/unread': { code: 0, data: { reply: 3, at: 0, like: 0, sys_msg: 0 } },
    },
  })
  const tabB = await createFixture(t, {
    url: 'https://www.bilibili.com/video/BV1test',
    cookie: 'DedeUserID=42',
    sharedLocal,
    apiResponses: {
      '/x/web-interface/nav': baseNav,
      '/x/msgfeed/unread': { code: 0, data: { reply: 3, at: 0, like: 0, sys_msg: 0 } },
    },
  })

  // Tab A starts a slow message unread request returning stale reply=3
  const origFetchA = tabA.window.fetch
  tabA.window.fetch = async (url, init) => {
    const s = String(url)
    if (s.includes('/x/msgfeed/unread')) {
      await slowMsgGate
      return { ok: true, status: 200, json: async () => ({ code: 0, data: { reply: 3, at: 0, like: 0, sys_msg: 0 } }) }
    }
    return origFetchA(url, init)
  }

  const rootA = tabA.document.getElementById('bewly-header-v3-host').shadowRoot
  const rootB = tabB.document.getElementById('bewly-header-v3-host').shadowRoot
  rootA.querySelector('[aria-label="消息"]').dispatchEvent(new tabA.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(15)

  // Meanwhile Tab B updates message unread to 0 via storage
  tabB.window.fetch = async url => {
    if (String(url).includes('/x/msgfeed/unread')) {
      return { ok: true, status: 200, json: async () => ({ code: 0, data: { reply: 0, at: 0, like: 0, sys_msg: 0 } }) }
    }
    return { ok: true, status: 200, json: async () => ({ code: 0, data: {} }) }
  }
  rootB.querySelector('[aria-label="消息"]').dispatchEvent(new tabB.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(30)
  assert.equal(rootA.querySelector('[aria-label="消息"] .bh-badge'), null)
  assert.equal(rootB.querySelector('[aria-label="消息"] .bh-badge'), null)

  // Now Tab A's stale in-flight response resolves with reply=3 -> must NOT restore red dot
  releaseSlowMsg()
  await tick(30)
  assert.equal(rootA.querySelector('[aria-label="消息"] .bh-badge'), null, 'Stale in-flight message response must not restore cleared badge')

  // Logged-out messages popover shows login prompt instead of menu links
  const loggedOut = await createFixture(t, {
    url: 'https://www.bilibili.com/',
    apiResponses: { '/x/web-interface/nav': { code: 0, data: { isLogin: false } } },
  })
  const loggedOutRoot = loggedOut.document.getElementById('bewly-header-v3-host').shadowRoot
  loggedOutRoot.querySelector('[aria-label="消息"]').dispatchEvent(new loggedOut.window.KeyboardEvent('keydown', { key: 'ArrowDown' }))
  await tick(30)
  assert.ok(loggedOutRoot.querySelector('.bh-messages-panel .bh-login-cta'), 'Logged-out messages panel should render login CTA')
  assert.equal(loggedOutRoot.querySelector('.bh-messages-panel .bh-menu-row'), null, 'Logged-out messages panel should not render message links')
})
