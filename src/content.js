import { optimizeCards } from './cards.js'
import { optimizeSearchTabs } from './searchTabs.js'
import { scheduleComments } from './comments.js'
import { defaults, subscribeSettings } from './storage.js'
import promo from './promo.css'
import download from './download.css'
import right from '../content.css'
import search from './search.css'
import dynamic from './dynamic.css'

// 扩展升级可能更换隔离上下文。空层声明用于在同一文档中识别遗留样式表。
const marker = '@layer bewly-header-runtime;'
const version = chrome.runtime.getManifest().version
const isHome = ['www.bilibili.com', 'bilibili.com'].includes(location.hostname) &&
  /^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i.test(location.pathname)

function scoped(menu, rules) {
  const selector = '.bili-header .' + menu
  return 'CSSScopeRule' in window
    ? `@scope (${selector}) { ${rules} }`
    : rules.replaceAll(':scope', selector)
}

// 只在开关变化时增减自己的样式表。暂停时连同选择器一起移除。
function start() {
  const sheets = new Map()
  const settings = {}
  let disposed = false
  let loading = false
  let motion
  let cancelSearchTabs
  let cancelCards
  let cancelComments

  function setSheet(key, rules) {
    const current = sheets.get(key)
    if (!rules) {
      if (!current) return
      const list = document.adoptedStyleSheets
      const index = list.indexOf(current.sheet)
      if (index >= 0) list.splice(index, 1)
      sheets.delete(key)
      return
    }
    if (current?.rules === rules) return
    const sheet = current?.sheet ?? new CSSStyleSheet()
    sheet.replaceSync(marker + '\n' + rules)
    if (!current) document.adoptedStyleSheets.push(sheet)
    sheets.set(key, { sheet, rules })
  }

  async function loadMotion() {
    loading = true
    try {
      const response = await fetch(chrome.runtime.getURL('home.css'))
      if (!response.ok) throw new Error(String(response.status))
      // 共用一次本地读取，分区栏隐藏时无需注册其动画和内联样式选择器。
      const [bar, channel] = (await response.text()).split('/* bewly:channel */')
      motion = { bar, channel }
      if (!disposed) applyHome()
    } catch (error) {
      if (!disposed) console.warn('BewlyHeader 无法加载首页动画', error)
    } finally {
      loading = false
    }
  }

  const on = key => Boolean(settings.enabled && settings[key])
  const video = location.hostname === 'www.bilibili.com' && location.pathname.startsWith('/video/')
  const isSearch = location.hostname === 'search.bilibili.com'
  const isFeed = location.hostname === 't.bilibili.com' && location.pathname === '/'

  function applyHome() {
    const smooth = on('smoothHeader')
    if (smooth && !motion && !loading) loadMotion()
    setSheet('smoothHeader', smooth && motion?.bar)
    setSheet('channel', on('hideFixedChannel')
      ? '.bili-feed4 > .header-channel { display: none !important; transition: none !important; }'
      : smooth && motion?.channel)
  }

  function apply(patch) {
    const changed = key => key in patch && patch[key] !== settings[key]
    const enabledChanged = changed('enabled')
    const leftChanged = enabledChanged || changed('hidePromo') || changed('hideDownload')
    const rightChanged = enabledChanged || changed('hideRightText')
    const commentsChanged = video && (enabledChanged || changed('preloadComments'))
    const homeChanged = isHome && (enabledChanged || changed('smoothHeader') || changed('hideFixedChannel'))
    Object.assign(settings, patch)
    if (!enabledChanged && !settings.enabled) return

    // 同步通知会发往所有标签页，只为受影响的菜单拼接规则。
    if (leftChanged) {
      const left = (on('hidePromo') ? promo : '') + (on('hideDownload') ? download : '')
      setSheet('left', left && scoped('left-entry', left))
    }
    if (rightChanged) setSheet('right', on('hideRightText') && scoped('right-entry', right))
    if (enabledChanged && (isHome || isSearch)) {
      cancelCards?.()
      cancelCards = settings.enabled ? optimizeCards(setSheet, isHome) : undefined
    }
    if (enabledChanged && isSearch) {
      setSheet('search', settings.enabled && search)
      cancelSearchTabs?.()
      cancelSearchTabs = settings.enabled ? optimizeSearchTabs() : undefined
    }
    if (enabledChanged && isFeed) setSheet('dynamic', settings.enabled && dynamic)
    if (commentsChanged) {
      if (on('preloadComments')) cancelComments ??= scheduleComments(setSheet)
      else {
        cancelComments?.()
        cancelComments = undefined
      }
    }
    if (homeChanged) applyHome()
  }

  // 等待同步设置，避免先应用默认样式又立刻撤销，引起首次布局变化。
  const unsubscribe = subscribeSettings(apply, () => {
    console.warn('BewlyHeader 无法读取设置，使用默认值。')
    apply(defaults)
  })

  return {
    version,
    dispose() {
      disposed = true
      unsubscribe()
      cancelCards?.()
      cancelSearchTabs?.()
      cancelComments?.()
      for (const key of sheets.keys()) setSheet(key, null)
    },
  }
}

const previous = window.__BILI_HF_CONTENT__
if (previous?.version !== version) {
  previous?.dispose?.()
  const list = document.adoptedStyleSheets
  for (let i = list.length - 1; i >= 0; i--) {
    if (list[i].cssRules[0]?.cssText === marker) list.splice(i, 1)
  }
  // 旧版通过根节点属性控制静态 CSS，清除后不再与新规则叠加。
  for (const name of ['hide-promo', 'hide-download', 'hide-right-text', 'hide-fixed-channel', 'motion']) {
    document.documentElement?.removeAttribute('data-bili-hf-' + name)
  }
  window.__BILI_HF_CONTENT__ = start()
}
