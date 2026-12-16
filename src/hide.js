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

// 只拦截视频预览层自身的进入事件，保留链接和内部按钮的交互。
const previewLayer = 'a[href*="/video/"] > .bili-video-card__image > .bili-video-card__image--wrap'
const sidebarPreviewLayer = '.rec-list :is(.video-page-card-small, .video-page-operator-card-small) .pic-box'

// 原生预览层同时负责显示“稍后再看”，拦截后由 CSS 接管显示。
const previewCss = `
${previewLayer}:hover .bili-watch-later--pip {
  display: flex !important;
}`

function startHide() {
  const site = resolveSiteContext()
  if (!site.supported) return { version, dispose() {} }

  const previewSelector = site.isVideo ? sidebarPreviewLayer : site.isHome || site.isSearch ? previewLayer : null
  function blockHoverPreview(event) {
    if (event.target.matches?.(previewSelector)) event.stopPropagation()
  }

  const styleManager = createHideStyleManager()
  let current = normalizeSettings(defaults)
  let disposed = false

  function apply(patch) {
    if (disposed) return
    current = normalizeSettings({ ...current, ...patch })
    const enabled = isSiteEnabled(site, current)
    const blockPreview = enabled && current.disableHoverPreview && previewSelector !== null
    if (blockPreview) document.addEventListener('mouseenter', blockHoverPreview, true)
    else document.removeEventListener('mouseenter', blockHoverPreview, true)
    if (enabled) {
      styleManager.update(buildHideOriginalCss(site, current) + (blockPreview && !site.isVideo ? previewCss : ''))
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
      document.removeEventListener('mouseenter', blockHoverPreview, true)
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
