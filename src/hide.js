import { buildHideOriginalCss, isSiteEnabled, resolveSiteContext } from './site.js'
import { defaults, normalizeSettings, subscribeSettings } from './storage.js'

const MARKER = '@layer bewly-header-v3-hide;'
const LEGACY_MARKER = '@layer bewly-header-runtime;'
const LEGACY_V3_MARKER = '@layer bewly-header-v3;'
const version = chrome.runtime.getManifest().version

function createHideStyleManager() {
  let sheet = null
  let styleEl = null
  let currentRules = ''

  function update(rules) {
    if (!rules) {
      clear()
      return
    }
    if (rules === currentRules) return
    currentRules = rules
    const fullCss = `${MARKER}\n${rules}`
    if (Array.isArray(document.adoptedStyleSheets) && typeof CSSStyleSheet === 'function') {
      try {
        if (!sheet) {
          sheet = new CSSStyleSheet()
          sheet.replaceSync(fullCss)
          document.adoptedStyleSheets.push(sheet)
        } else {
          sheet.replaceSync(fullCss)
        }
        return
      } catch {
        // 回退到 <style> 标签（如 jsdom 环境）
      }
    }
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.setAttribute('data-bewly-header-v3-hide', '')
      ;(document.head || document.documentElement).append(styleEl)
    }
    styleEl.textContent = fullCss
  }

  function clear() {
    currentRules = ''
    if (sheet && Array.isArray(document.adoptedStyleSheets)) {
      const idx = document.adoptedStyleSheets.indexOf(sheet)
      if (idx >= 0) document.adoptedStyleSheets.splice(idx, 1)
      sheet = null
    }
    if (styleEl) {
      styleEl.remove()
      styleEl = null
    }
  }

  return { update, clear }
}

function startHide() {
  const site = resolveSiteContext()
  if (!site.supported) return { version, dispose() {} }

  const styleManager = createHideStyleManager()
  let current = normalizeSettings(defaults)
  let disposed = false

  function apply(patch) {
    if (disposed) return
    current = normalizeSettings({ ...current, ...patch })
    if (isSiteEnabled(site, current)) {
      styleManager.update(buildHideOriginalCss(site, current))
    } else {
      styleManager.clear()
    }
  }

  const unsubscribe = subscribeSettings(apply, () => apply(defaults))

  return {
    version,
    dispose() {
      disposed = true
      unsubscribe()
      styleManager.clear()
    },
  }
}

const previous = window.__BILI_HF_HIDE__
if (previous?.version !== version) {
  previous?.dispose?.()
  if (Array.isArray(document.adoptedStyleSheets)) {
    const list = document.adoptedStyleSheets
    for (let i = list.length - 1; i >= 0; i--) {
      const firstRule = list[i].cssRules?.[0]?.cssText
      if (firstRule === MARKER || firstRule === LEGACY_MARKER || firstRule === LEGACY_V3_MARKER) {
        list.splice(i, 1)
      }
    }
  }
  document.querySelectorAll?.('style[data-bewly-header-v3-hide], style[data-bewly-header-v3]').forEach(el => el.remove())
  window.__BILI_HF_HIDE__ = startHide()
}
