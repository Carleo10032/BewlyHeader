import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
const sdk = 'https://s1.hdslb.com/bfs/static/fingerprint/shm/lib/du_web_sdk_3.0.0.js'

test('wheel optimization runs before page scripts independently of the navbar', () => {
  const entry = JSON.parse(read('manifest.json')).content_scripts.find(s => s.js.includes('wheel.js'))
  assert.deepEqual(entry.matches, ['*://*.bilibili.com/*'])
  assert.equal(entry.world, 'MAIN')
  assert.equal(entry.run_at, 'document_start')
  assert.equal(entry.all_frames, true)
})

test('only the SDK window wheel counter becomes passive and remains removable', t => {
  const { window } = new JSDOM('', { runScripts: 'outside-only' })
  t.after(() => window.close())
  window.eval(read('wheel.js'))
  const register = (url, name = 'GetMouse') =>
    window.eval(`(function ${name}(target, type, fn, options) {
      target.addEventListener(type, fn, options)
    })\n//# sourceURL=${url}`)
  const fire = (target, type) => target.dispatchEvent(new window.Event(type, { cancelable: true }))
  let calls = 0
  const fn = e => { calls++; e.preventDefault() }
  const options = Object.freeze({ capture: true, passive: false })
  register(sdk)(window, 'wheel', fn, options)
  assert.equal(fire(window, 'wheel'), true)
  assert.equal(calls, 1)
  window.removeEventListener('wheel', fn, true)
  fire(window, 'wheel')
  assert.equal(calls, 1)
  register(sdk)(window, 'wheel', fn, { once: true })
  fire(window, 'wheel')
  fire(window, 'wheel')
  assert.equal(calls, 2)
  for (const [source, name, target, type] of [
    [sdk, 'GetMouse', window.document.body, 'wheel'],
    [sdk, 'GetMouse', window, 'click'],
    [sdk, 'Player', window, 'wheel'],
    ['https://www.bilibili.com/player.js', 'GetMouse', window, 'wheel'],
  ]) {
    register(source, name)(target, type, fn, options)
    assert.equal(fire(target, type), false)
    target.removeEventListener(type, fn, true)
  }
})

test('install only reinjects navbar scripts on existing supported tabs', async () => {
  const manifest = JSON.parse(read('manifest.json'))
  const { runInNewContext } = await import('node:vm')
  let install
  let urls
  const injected = []
  const chrome = {
    runtime: {
      getManifest: () => manifest,
      onInstalled: { addListener: fn => { install = fn } },
      onMessage: { addListener() {} },
    },
    tabs: { query: async ({ url }) => {
      urls = url
      return [{ id: 42 }, { id: 43, discarded: true }]
    } },
    scripting: { executeScript: async config => injected.push(config) },
  }
  runInNewContext(read('background.js'), { chrome })
  await install()
  assert.ok(urls.includes('*://search.bilibili.com/*'))
  assert.ok(!urls.includes('*://*.bilibili.com/*'))
  assert.deepEqual(structuredClone(injected), [
    { target: { tabId: 42 }, files: ['hide.js', 'content.js'] },
  ])
})

test('skip only window unload registrations explicitly denied by the document policy', t => {
  const { window } = new JSDOM('', { runScripts: 'outside-only' })
  t.after(() => window.close())
  const forwarded = []
  window.addEventListener = function (type) { forwarded.push(type) }
  window.eval(read('wheel.js'))
  const handler = () => {}
  window.addEventListener('unload', handler)
  const policy = { features: () => [], allowsFeature: () => false }
  window.document.featurePolicy = policy
  window.addEventListener('unload', handler)
  policy.features = () => ['unload']
  window.addEventListener('unload', handler)
  window.addEventListener('beforeunload', handler)
  window.addEventListener('pagehide', handler)
  window.addEventListener.call(window.document.body, 'unload', handler)
  assert.deepEqual(forwarded, ['unload', 'unload', 'beforeunload', 'pagehide', 'unload'])
  policy.allowsFeature = () => true
  window.addEventListener('unload', handler)
  assert.equal(forwarded.length, 6)
})
