const SITE_BY_HOST = {
  'www.bilibili.com': 'www',
  'bilibili.com': 'www',
  't.bilibili.com': 't',
  'search.bilibili.com': 'search',
  'space.bilibili.com': 'space',
  'message.bilibili.com': 'message',
}

const EXCLUDED_PATH_PREFIXES = [
  '/blackboard/',
  '/festival/',
  '/activity/',
  '/correspond/',
  '/h5/',
  '/player/',
]

// 对齐 Bilibili Evolved entry.ts 的 globalFixedExclude 列表，避免遮挡页面原生吸顶栏
const GLOBAL_FIXED_EXCLUDE_WWW_PREFIXES = [
  '/read',
  '/opus',
  '/account/history',
  '/history',
  '/v/topic/detail',
  '/watchlater/list',
]

const HOME_PATH_RE = /^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i

export function resolveSiteContext(loc = window.location, isTopFrame = window.self === window.top) {
  if (!isTopFrame) return { supported: false, reason: 'iframe' }
  const hostname = (loc.hostname || '').toLowerCase()
  const pathname = loc.pathname || '/'
  const siteId = SITE_BY_HOST[hostname]
  if (!siteId) return { supported: false, reason: 'host-excluded', hostname }

  if (siteId === 'www' && EXCLUDED_PATH_PREFIXES.some(prefix => pathname.startsWith(prefix))) {
    return { supported: false, reason: 'path-excluded', siteId, hostname, pathname }
  }

  const isHome = siteId === 'www' && HOME_PATH_RE.test(pathname)
  const isTopicDetail = siteId === 'www' && pathname.startsWith('/v/topic/detail')
  const isChannel =
    siteId === 'www' &&
    pathname.startsWith('/v/') &&
    !pathname.startsWith('/v/popular') &&
    !isTopicDetail
  const isSpace = siteId === 'space'
  const isSearch = siteId === 'search'
  const isMessage = siteId === 'message'
  const isDynamic = siteId === 't'
  const isHistoryPage =
    siteId === 'www' &&
    (pathname.startsWith('/account/history') || pathname === '/history' || pathname.startsWith('/history/'))
  const isVideo = siteId === 'www' && (pathname.startsWith('/video/') || pathname.startsWith('/bangumi/play/'))

  const allowGlobalFixed =
    !isSpace &&
    !(siteId === 'www' && GLOBAL_FIXED_EXCLUDE_WWW_PREFIXES.some(prefix => pathname.startsWith(prefix)))

  const hasBannerImmediate = isHome || isSpace
  const hasBannerCandidate = isChannel
  const hasBanner = hasBannerImmediate || hasBannerCandidate

  return {
    supported: true,
    siteId,
    hostname,
    pathname,
    isHome,
    isChannel,
    isSpace,
    isSearch,
    isMessage,
    isDynamic,
    isHistoryPage,
    isVideo,
    allowGlobalFixed,
    hasBannerImmediate,
    hasBannerCandidate,
    hasBanner,
  }
}

export function isSiteEnabled(context, settings) {
  if (!context?.supported || !settings?.enabled) return false
  return Array.isArray(settings.enabledSites) && settings.enabledSites.includes(context.siteId)
}

/**
 * 参考 Bilibili Evolved transparent-fill.ts 检测页面是否实际渲染了 Banner 图片/视频。
 */
export function hasActualBanner(doc = document) {
  const nodes = doc.querySelectorAll?.(
    '.animated-banner video, .banner-img img, #banner_link, .international-header .bili-banner, .bili-header__banner',
  )
  if (!nodes || !nodes.length) return false
  for (const el of nodes) {
    if (el.style?.backgroundImage) return true
    if (el.getAttribute?.('src') || el.src) return true
    if (el.querySelector?.('.animated-banner, .banner-img img, video')) return true
  }
  return false
}

/**
 * 对齐 Bilibili Evolved hide-original.scss 的扁平隐藏策略：
 * - 隐藏原生顶栏条，不触发复杂选择器回溯。
 * - 历史记录页保持 #biliMainHeader 高度自适应（兼容 Evolved #4459）。
 * - 固定模式下避让动态页与消息页原生吸顶容器，并按设置隐藏首页/搜索吸顶条。
 */
export function buildHideOriginalCss(context, settings) {
  const height = Number(settings?.height) || 54
  const isFixed = Boolean(context.allowGlobalFixed && settings?.globalFixed)
  const rules = [
    `:root { --bewly-navbar-height: ${height}px; }`,
    `#biliMainHeader .bili-header__bar,
#biliMainHeader .mini-header,
#biliMainHeader .base-mini-header,
.bili-header__bar,
#internationalHeader .mini-header,
.international-header .mini-header,
.mini-header__content {
  display: none !important;
}`,
    `.bili-header,
.international-header {
  min-height: ${height}px !important;
}`,
  ]

  if (context.isHistoryPage) {
    rules.push(
      `#biliMainHeader:not(.z-top-container) {
  height: auto !important;
}`,
    )
  } else if (!context.hasBanner) {
    rules.push(
      `#biliMainHeader,
#internationalHeader,
.international-header {
  height: ${height}px !important;
  min-height: ${height}px !important;
  max-height: ${height}px !important;
  overflow: hidden !important;
  visibility: hidden !important;
  pointer-events: none !important;
}`,
    )
  }

  if (context.isMessage) {
    rules.push(
      `#message-navbar,
#link-navbar-vm,
.link-navbar-ctnr {
  height: ${height}px !important;
  min-height: ${height}px !important;
  max-height: ${height}px !important;
  overflow: hidden !important;
  visibility: hidden !important;
  pointer-events: none !important;
}
.link-top-container#tab-container {
  top: ${height}px !important;
}`,
    )
  }

  if (context.isHome && settings?.hideFixedChannel) {
    rules.push(
      `.bili-feed4 .header-channel {
  display: none !important;
  top: 0 !important;
}`,
    )
  }

  // 结果页的吸顶搜索也在同一行内。只隐藏搜索行，保留分类和筛选。
  if (context.isSearch && !settings?.hiddenItems?.includes('search')) {
    rules.push(
      `.search-layout .search-header > .search-input,
.search-layout .search-entry-page .search-center > .search-input {
  display: none !important;
}
.search-layout .search-header {
  padding-top: 6px;
}`,
    )
  }

  if (context.isDynamic && isFixed) {
    rules.push(
      `.left-panel .adaptive-scroll .scroll-content {
  top: ${height}px !important;
}
.right-panel .adaptive-scroll .scroll-content {
  top: ${height + 8}px !important;
}`,
    )
  }

  return rules.join('\n')
}
