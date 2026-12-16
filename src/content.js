import { createApp, reactive } from 'vue'
import { installVideoReturn } from './videoReturn.js'
import NavbarApp from './navbar/NavbarApp.vue'
import navbarCss from './navbar/navbar.css'
import { hasActualBanner, isSiteEnabled, resolveSiteContext } from './site.js'
import { defaults, normalizeSettings, subscribeSettings } from './storage.js'

const HOST_ID = 'bewly-header-v3-host'
const LEGACY_SENTINEL_ID = 'bewly-header-v3-sentinel'
const version = chrome.runtime.getManifest().version

function detectDarkMode(themeMode) {
  if (themeMode === 'dark') return true
  if (themeMode === 'light') return false
  const html = document.documentElement
  if (
    html?.classList?.contains('dark') ||
    html?.classList?.contains('bili_dark') ||
    html?.getAttribute('data-dark') === 'true' ||
    html?.getAttribute('data-theme') === 'dark' ||
    document.body?.classList?.contains('dark')
  ) {
    return true
  }
  return Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches)
}

function detectWebFullscreen() {
  if (document.fullscreenElement) return true
  const root = document.documentElement
  const body = document.body
  return Boolean(
    root?.classList?.contains('player-full-win') ||
      body?.classList?.contains('player-full-win') ||
      body?.classList?.contains('webscreen-fix') ||
      body?.classList?.contains('bpx-state-web-fullscreen'),
  )
}

function start() {
  const site = resolveSiteContext()
  if (!site.supported) {
    return { version, dispose() {} }
  }

  const state = reactive({
    site,
    settings: normalizeSettings(defaults),
    hasBanner: site.hasBannerImmediate,
    isDark: detectDarkMode('auto'),
    isHiddenFullscreen: false,
  })

  let disposed = false
  let mounted = false
  let app = null
  let hostEl = null
  let darkMedia = null
  let htmlAttrObserver = null
  let bannerTimer = null
  let removeVideoReturn = null

  function stopBannerCheck() {
    clearTimeout(bannerTimer)
    bannerTimer = null
  }

  // 对非首页的候选页面（如 /v/ 分区页）做有期限的异步 Banner 检测，找到或超时即停，无常驻监听
  function startBannerCheck() {
    stopBannerCheck()
    if (site.hasBannerImmediate) {
      state.hasBanner = true
      return
    }
    if (!site.hasBannerCandidate) {
      state.hasBanner = false
      return
    }
    let attempts = 0
    const maxAttempts = 6
    const probe = () => {
      if (disposed || !mounted) return
      if (hasActualBanner(document)) {
        state.hasBanner = true
        bannerTimer = null
        return
      }
      attempts += 1
      if (attempts < maxAttempts) {
        bannerTimer = setTimeout(probe, 250)
      } else {
        state.hasBanner = false
        bannerTimer = null
      }
    }
    probe()
  }

  function syncTheme() {
    state.isDark = detectDarkMode(state.settings.theme)
  }

  function syncFullscreen() {
    state.isHiddenFullscreen = detectWebFullscreen()
  }

  function mountNavbar() {
    if (disposed || mounted) return
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', mountNavbar, { once: true })
      return
    }

    document.getElementById(HOST_ID)?.remove()
    hostEl = document.createElement('div')
    hostEl.id = HOST_ID
    const shadow = hostEl.attachShadow({ mode: 'open' })

    if (typeof CSSStyleSheet === 'function' && Array.isArray(shadow.adoptedStyleSheets)) {
      try {
        const s = new CSSStyleSheet()
        s.replaceSync(navbarCss)
        shadow.adoptedStyleSheets = [s]
      } catch {
        const styleTag = document.createElement('style')
        styleTag.textContent = navbarCss
        shadow.append(styleTag)
      }
    } else {
      const styleTag = document.createElement('style')
      styleTag.textContent = navbarCss
      shadow.append(styleTag)
    }

    const mountPoint = document.createElement('div')
    shadow.append(mountPoint)
    document.body.insertAdjacentElement('beforeend', hostEl)

    app = createApp(NavbarApp, { state })
    app.mount(mountPoint)
    mounted = true
    if (site.isVideo) removeVideoReturn = installVideoReturn()

    syncTheme()
    syncFullscreen()
    startBannerCheck()

    darkMedia = window.matchMedia?.('(prefers-color-scheme: dark)')
    darkMedia?.addEventListener?.('change', syncTheme)
    document.addEventListener('fullscreenchange', syncFullscreen)

    if (typeof MutationObserver === 'function' && document.documentElement) {
      htmlAttrObserver = new MutationObserver(() => {
        syncTheme()
        syncFullscreen()
      })
      htmlAttrObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'data-dark', 'data-theme'],
      })
      if (site.isVideo && document.body) {
        htmlAttrObserver.observe(document.body, {
          attributes: true,
          attributeFilter: ['class'],
        })
      }
    }
  }

  function unmountNavbar() {
    removeVideoReturn?.()
    removeVideoReturn = null
    stopBannerCheck()
    document.removeEventListener('DOMContentLoaded', mountNavbar)
    document.removeEventListener('fullscreenchange', syncFullscreen)
    darkMedia?.removeEventListener?.('change', syncTheme)
    darkMedia = null
    htmlAttrObserver?.disconnect()
    htmlAttrObserver = null
    if (app) {
      app.unmount()
      app = null
    }
    hostEl?.remove()
    hostEl = null
    mounted = false
  }

  function apply(patch) {
    if (disposed) return
    const next = normalizeSettings({ ...state.settings, ...patch })
    Object.assign(state.settings, next)
    if (isSiteEnabled(site, state.settings)) {
      syncTheme()
      mountNavbar()
    } else {
      unmountNavbar()
    }
  }

  const unsubscribe = subscribeSettings(apply, () => {
    console.warn('BewlyHeader 无法读取设置，使用默认值。')
    apply(defaults)
  })

  return {
    version,
    dispose() {
      disposed = true
      unsubscribe()
      unmountNavbar()
    },
  }
}

const previous = window.__BILI_HF_CONTENT__
if (previous?.version !== version) {
  previous?.dispose?.()
  document.getElementById?.(HOST_ID)?.remove()
  document.getElementById?.(LEGACY_SENTINEL_ID)?.remove()
  for (const name of ['hide-promo', 'hide-download', 'hide-right-text', 'hide-fixed-channel', 'motion']) {
    document.documentElement?.removeAttribute('data-bili-hf-' + name)
  }
  window.__BILI_HF_CONTENT__ = start()
}
