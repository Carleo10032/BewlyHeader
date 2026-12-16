import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/videoReturn.js', import.meta.url), 'utf8')

function fixture(t, reduced = false) {
  const { window } = new JSDOM(`
    <div class="rec-list"><div class="video-page-card-small">
      <a href="/video/BVnew/?from=rec"><span>视频</span></a>
      <a href="https://space.bilibili.com/42">作者</a>
      <button>稍后再看</button>
    </div></div>
    <a href="/video/BVnew/">普通链接</a>
  `, { url: 'https://www.bilibili.com/video/BVold/', runScripts: 'outside-only' })
  t.after(() => window.close())
  let now = 0
  const frames = new Map()
  let id = 0
  window.requestAnimationFrame = cb => { frames.set(++id, cb); return id }
  window.cancelAnimationFrame = key => frames.delete(key)
  window.performance.now = () => now
  window.matchMedia = () => ({ matches: reduced })
  window.navigation = new window.EventTarget()
  window.scrollY = 900
  const positions = []
  window.scrollTo = ({ top, behavior }) => {
    assert.equal(behavior, 'instant')
    positions.push(top)
    window.scrollY = top
  }
  const remove = window.eval(source.replace('export function', 'function') + '\ninstallVideoReturn()')
  const link = window.document.querySelector('a')
  window.document.addEventListener('click', e => e.preventDefault())
  return {
    window, frames, positions, link, remove,
    click(selector = 'span', options = {}) {
      window.document.querySelector(selector).dispatchEvent(new window.MouseEvent('click', {
        bubbles: true, cancelable: true, ...options,
      }))
    },
    navigate(path = '/video/BVnew/') { window.history.pushState({}, '', path) },
    tick(time) {
      now = time
      const pending = [...frames.values()]
      frames.clear()
      pending.forEach(cb => cb(time))
    },
  }
}

test('only animate after the expected video is active and finish within 260ms', t => {
  const f = fixture(t)
  f.click()
  f.tick(15)
  assert.equal(f.positions.length, 0)
  f.navigate()
  f.tick(30)
  f.tick(95)
  f.tick(160)
  f.tick(225)
  f.tick(290)
  assert.deepEqual(f.positions.map(Math.round), [900, 354, 110, 22, 0])
  assert.equal(f.frames.size, 0)
})

test('ignore unrelated, modified and new-tab clicks, expired or mismatched routes', t => {
  const f = fixture(t)
  for (const selector of ['a:nth-child(2)', 'button', 'body > a']) {
    f.click(selector)
    assert.equal(f.frames.size, 0)
  }
  for (const opts of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { button: 1 }]) {
    f.click('span', opts)
    assert.equal(f.frames.size, 0)
  }
  f.link.target = '_blank'
  f.click()
  assert.equal(f.frames.size, 0)
  f.link.target = ''
  f.click()
  f.tick(200)
  assert.equal(f.frames.size, 0)
  f.click()
  f.navigate('/video/BVother/')
  f.tick(216)
  assert.equal(f.positions.length, 0)
  assert.equal(f.frames.size, 0)
})

test('manual input or extension teardown cancels pending animation', t => {
  for (const action of ['wheel', 'pointerdown', 'touchstart', 'keydown', 'dispose']) {
    const f = fixture(t)
    f.click()
    f.navigate()
    f.tick(16)
    f.tick(80)
    if (action === 'dispose') f.remove()
    else f.window.dispatchEvent(new f.window.KeyboardEvent(action, { key: 'PageDown' }))
    f.tick(300)
    assert.equal(f.frames.size, 0)
    assert.equal(f.positions.length, 2)
  }
})

test('reduced motion skips the animation', t => {
  const f = fixture(t, true)
  f.click()
  f.navigate()
  f.tick(16)
  assert.deepEqual(f.positions, [0])
  assert.equal(f.frames.size, 0)
})

function traverse(f, path, index = 0, navigationType = 'traverse') {
  const { window } = f
  const from = { index: 1, url: window.location.href }
  f.navigate(path)
  window.navigation.currentEntry = { index }
  window.navigation.dispatchEvent(Object.assign(new window.Event('currententrychange'), {
    from, navigationType,
  }))
  window.dispatchEvent(new window.PopStateEvent('popstate'))
}

test('back to another video survives popstate and uses the same return animation', t => {
  const f = fixture(t)
  traverse(f, '/video/BVprevious/')
  f.tick(10)
  f.tick(140)
  f.tick(270)
  assert.deepEqual(f.positions.map(Math.round), [900, 110, 0])
  assert.equal(f.frames.size, 0)
})

test('skip forward, same video, unrelated pages, push and removed listener', t => {
  const f = fixture(t)
  traverse(f, '/video/BVnew/', 2)
  traverse(f, '/video/BVnew/?p=2#reply')
  traverse(f, '/search/')
  traverse(f, '/video/BVold/')
  traverse(f, '/video/BVnext/', 0, 'push')
  f.remove()
  traverse(f, '/video/BVold/')
  assert.equal(f.frames.size, 0)
})

test('back replaces a pending card animation and can be interrupted by wheel', t => {
  const f = fixture(t)
  f.click()
  f.navigate()
  traverse(f, '/video/BVold/')
  assert.equal(f.frames.size, 1)
  f.tick(16)
  f.window.dispatchEvent(new f.window.WheelEvent('wheel'))
  f.tick(300)
  assert.deepEqual(f.positions, [900])
})
