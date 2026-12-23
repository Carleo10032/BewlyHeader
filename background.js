const ALLOWED_HOSTS = new Set([
  'api.bilibili.com',
  'api.vc.bilibili.com',
  'api.live.bilibili.com',
  's.search.bilibili.com',
  'passport.bilibili.com',
  'www.bilibili.com',
])

function isAllowedApiUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl)
    return parsed.protocol === 'https:' && ALLOWED_HOSTS.has(parsed.hostname)
  } catch {
    return false
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  try {
    // 仅补载隔离环境里的顶栏。MAIN 脚本必须在页面注册监听器前运行，刷新时由 Chrome 注入。
    const scripts = chrome.runtime.getManifest().content_scripts.filter(
      entry => (entry.world ?? 'ISOLATED') === 'ISOLATED',
    )
    if (!scripts.length) return
    const matches = scripts[0].matches
    const files = scripts.flatMap(entry => entry.js || [])
    const tabs = await chrome.tabs.query({ url: matches })
    await Promise.allSettled(
      tabs
        .filter(tab => typeof tab.id === 'number' && !tab.discarded)
        .map(tab => chrome.scripting.executeScript({ target: { tabId: tab.id }, files })),
    )
  } catch (error) {
    console.warn('BewlyHeader 注入已打开标签页失败', error)
  }
})

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || message.type !== 'bewly-api') return false
  ;(async () => {
    try {
      const { url, method = 'GET', body, contentType, cache } = message
      if (!isAllowedApiUrl(url)) {
        sendResponse({ ok: false, status: 400, error: 'Unsupported API host' })
        return
      }
      const headers = { Accept: 'application/json, text/plain, */*' }
      if (contentType) headers['Content-Type'] = contentType
      const init = {
        method,
        credentials: message.credentials === 'omit' ? 'omit' : 'include',
        headers,
      }
      if (cache) init.cache = cache
      if (body !== undefined && method !== 'GET' && method !== 'HEAD') {
        init.body = body
      }
      const response = await fetch(url, init)
      const text = await response.text()
      let data = null
      try {
        data = JSON.parse(text)
      } catch {
        data = text
      }
      sendResponse({ ok: response.ok, status: response.status, data })
    } catch (error) {
      sendResponse({ ok: false, status: 0, error: String(error?.message || error) })
    }
  })()
  return true
})
