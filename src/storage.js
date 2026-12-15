export const defaults = {
  enabled: true,
  hidePromo: true,
  hideRightText: false,
  hideFixedChannel: false,
  smoothHeader: false,
  hideDownload: false,
  preloadComments: true,
}

// 先订阅，避免异步读取期间的设置更新被旧快照覆盖。
export function subscribeSettings(apply, onError) {
  let pending = {}
  let disposed = false
  function onChange(changes, area) {
    if (disposed || area !== 'sync') return
    const patch = {}
    for (const key of Object.keys(defaults)) {
      if (changes[key]) patch[key] = changes[key].newValue ?? defaults[key]
    }
    if (pending) Object.assign(pending, patch)
    else apply(patch)
  }
  chrome.storage.onChanged.addListener(onChange)

  chrome.storage.sync.get(defaults, values => {
    if (disposed) return
    const failed = chrome.runtime.lastError
    const initial = { ...defaults, ...values, ...pending }
    pending = null
    if (failed) onError()
    else apply(initial)
  })

  return () => {
    disposed = true
    // 升级后原上下文的 storage API 可能已被浏览器释放。
    if (chrome.runtime?.id) chrome.storage.onChanged.removeListener(onChange)
  }
}
