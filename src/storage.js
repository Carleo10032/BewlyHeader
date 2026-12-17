export const NAV_ITEMS = [
  { id: 'blank1', label: '弹性空白 1', desc: '最左侧弹性占位（默认隐藏）', kind: 'blank' },
  { id: 'logo', label: '首页', desc: 'B 站主站入口', kind: 'nav' },
  { id: 'categories', label: '分区', desc: '全站分区导航网格', kind: 'nav' },
  { id: 'bangumi', label: '番剧', desc: '番剧频道入口', kind: 'nav' },
  { id: 'ranking', label: '排行榜', desc: '热门与全站排行榜', kind: 'nav' },
  { id: 'live', label: '直播', desc: '直播入口与关注开播列表', kind: 'nav' },
  { id: 'game', label: '游戏中心', desc: '哔哩哔哩游戏中心', kind: 'nav' },
  { id: 'mall', label: '会员购', desc: '周边与漫展票务', kind: 'nav' },
  { id: 'manga', label: '漫画', desc: '哔哩哔哩漫画', kind: 'nav' },
  { id: 'download', label: '下载客户端', desc: '客户端下载入口', kind: 'nav' },
  { id: 'blank2', label: '弹性空白 2', desc: '左侧导航与搜索框之间的弹性占位', kind: 'blank' },
  { id: 'search', label: '搜索框', desc: '热搜、搜索历史与实时联想', kind: 'search' },
  { id: 'blank3', label: '弹性空白 3', desc: '搜索框与右侧图标之间的弹性占位', kind: 'blank' },
  { id: 'userInfo', label: '用户头像', desc: '个人资产卡片与账号管理', kind: 'action' },
  { id: 'vip', label: '大会员', desc: '大会员中心入口', kind: 'action' },
  { id: 'messages', label: '消息', desc: '未读数提醒与分类直达', kind: 'action' },
  { id: 'dynamics', label: '动态', desc: '关注 UP 动态图文流', kind: 'action' },
  { id: 'favorites', label: '收藏', desc: '收藏夹分类与视频列表', kind: 'action' },
  { id: 'watchlater', label: '稍后再看', desc: '待看列表与快捷移除', kind: 'action' },
  { id: 'history', label: '历史', desc: '观看历史与进度条筛选', kind: 'action' },
  { id: 'upload', label: '投稿', desc: '创作中心与投稿快捷入口', kind: 'action' },
  { id: 'blank4', label: '弹性空白 4', desc: '最右侧弹性占位（默认隐藏）', kind: 'blank' },
]

export const SITES = [
  { id: 'www', label: '主站', desc: '首页、视频、番剧、分区、排行榜与专栏' },
  { id: 't', label: '动态页', desc: 't.bilibili.com 关注动态流' },
  { id: 'search', label: '搜索页', desc: 'search.bilibili.com 搜索结果页' },
  { id: 'space', label: '个人空间', desc: 'space.bilibili.com UP 主与个人主页' },
  { id: 'message', label: '消息中心', desc: 'message.bilibili.com 互动消息与私信' },
]

const ALL_ITEM_IDS = NAV_ITEMS.map(item => item.id)
const ALL_ITEM_SET = new Set(ALL_ITEM_IDS)
const ALL_SITE_SET = new Set(SITES.map(site => site.id))
const BLANK_SET = new Set(['blank1', 'blank2', 'blank3', 'blank4'])

export const defaults = {
  enabled: true,
  theme: 'auto',
  transparentOnBanner: true,
  globalFixed: true,
  shadow: true,
  height: 54,
  paddingPercent: 4,
  searchBarWidth: 22,
  hideRightText: false,
  hideFixedChannel: true,
  openInNewTab: false,
  personalizedSearch: true,
  itemOrder: [...ALL_ITEM_IDS],
  hiddenItems: ['blank1', 'blank4', 'game', 'mall', 'manga', 'download', 'vip'],
  enabledSites: ['www', 't', 'search', 'space', 'message'],
}

function normalizeOrder(list, validIds) {
  const seen = new Set()
  const validSet = new Set(validIds)
  const result = []
  if (Array.isArray(list)) {
    for (const id of list) {
      if (typeof id === 'string' && validSet.has(id) && !seen.has(id)) {
        seen.add(id)
        result.push(id)
      }
    }
  }
  for (const id of validIds) {
    if (!seen.has(id)) result.push(id)
  }
  return result
}

function normalizeSetList(list, validSet, fallback) {
  if (!Array.isArray(list)) return [...fallback]
  const seen = new Set()
  const result = []
  for (const id of list) {
    if (typeof id === 'string' && validSet.has(id) && !seen.has(id)) {
      seen.add(id)
      result.push(id)
    }
  }
  return result
}

// 如果用户存量配置来自旧版（尚未包含 blank4），保留用户的非空白项显隐，并将 4 个弹性空白重置为 Evolved 标准位置
function hasV4Blanks(raw) {
  return Array.isArray(raw.itemOrder) && raw.itemOrder.includes('blank4')
}

function resolveItemOrder(raw) {
  if (hasV4Blanks(raw)) return normalizeOrder(raw.itemOrder, ALL_ITEM_IDS)
  if (Array.isArray(raw.itemOrder) || Array.isArray(raw.leftOrder) || Array.isArray(raw.rightOrder)) {
    const rawList = Array.isArray(raw.itemOrder)
      ? raw.itemOrder
      : [...(raw.leftOrder || []), 'search', ...(raw.rightOrder || [])]
    const nonBlanks = rawList.filter(id => typeof id === 'string' && ALL_ITEM_SET.has(id) && !BLANK_SET.has(id))
    const searchIdx = nonBlanks.indexOf('search')
    if (searchIdx >= 0) {
      const before = nonBlanks.slice(0, searchIdx)
      const after = nonBlanks.slice(searchIdx + 1)
      return normalizeOrder(['blank1', ...before, 'blank2', 'search', 'blank3', ...after, 'blank4'], ALL_ITEM_IDS)
    }
  }
  return [...ALL_ITEM_IDS]
}

function resolveHiddenItems(raw) {
  if (hasV4Blanks(raw)) {
    return normalizeSetList(raw.hiddenItems, ALL_ITEM_SET, defaults.hiddenItems)
  }
  if (!Array.isArray(raw.hiddenItems)) return [...defaults.hiddenItems]
  const nonBlanks = raw.hiddenItems.filter(id => typeof id === 'string' && ALL_ITEM_SET.has(id) && !BLANK_SET.has(id))
  if (raw.showSearch === false && !nonBlanks.includes('search')) nonBlanks.push('search')
  return [...new Set(['blank1', 'blank4', ...nonBlanks])]
}

export function normalizeSettings(raw = {}) {
  const height = Number(raw.height)
  const paddingPercent = Number(raw.paddingPercent)
  const searchBarWidth = Number(raw.searchBarWidth)
  const theme = raw.theme === 'light' || raw.theme === 'dark' ? raw.theme : 'auto'
  return {
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : defaults.enabled,
    theme,
    transparentOnBanner:
      typeof raw.transparentOnBanner === 'boolean' ? raw.transparentOnBanner : defaults.transparentOnBanner,
    globalFixed: typeof raw.globalFixed === 'boolean' ? raw.globalFixed : defaults.globalFixed,
    shadow: typeof raw.shadow === 'boolean' ? raw.shadow : defaults.shadow,
    height: height >= 48 && height <= 64 ? height : defaults.height,
    paddingPercent:
      Number.isFinite(paddingPercent) && paddingPercent >= 0 && paddingPercent <= 15
        ? paddingPercent
        : defaults.paddingPercent,
    searchBarWidth:
      Number.isFinite(searchBarWidth) && searchBarWidth >= 10 && searchBarWidth <= 45
        ? searchBarWidth
        : defaults.searchBarWidth,
    hideRightText: typeof raw.hideRightText === 'boolean' ? raw.hideRightText : defaults.hideRightText,
    hideFixedChannel: typeof raw.hideFixedChannel === 'boolean' ? raw.hideFixedChannel : defaults.hideFixedChannel,
    openInNewTab: typeof raw.openInNewTab === 'boolean' ? raw.openInNewTab : defaults.openInNewTab,
    personalizedSearch: typeof raw.personalizedSearch === 'boolean' ? raw.personalizedSearch : defaults.personalizedSearch,
    itemOrder: resolveItemOrder(raw),
    hiddenItems: resolveHiddenItems(raw),
    enabledSites: normalizeSetList(raw.enabledSites, ALL_SITE_SET, defaults.enabledSites),
  }
}

export function subscribeSettings(apply, onError) {
  let pending = {}
  let disposed = false

  function onChange(changes, area) {
    if (disposed || area !== 'sync') return
    const patch = {}
    let hasKnown = false
    for (const key of Object.keys(defaults)) {
      if (changes[key]) {
        patch[key] = changes[key].newValue ?? defaults[key]
        hasKnown = true
      }
    }
    if (!hasKnown) return
    if (pending) Object.assign(pending, patch)
    else apply(patch)
  }

  chrome.storage.onChanged.addListener(onChange)

  chrome.storage.sync.get(defaults, values => {
    if (disposed) return
    const failed = chrome.runtime.lastError
    const merged = normalizeSettings({ ...defaults, ...values, ...pending })
    pending = null
    if (failed) onError?.()
    else apply(merged)
  })

  return () => {
    disposed = true
    if (chrome.runtime?.id) chrome.storage.onChanged.removeListener(onChange)
  }
}
