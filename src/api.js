const CACHE_TTL = {
  nav: 60_000,
  stat: 60_000,
  unread: 45_000,
  searchDefault: 120_000,
  hotSearch: 120_000,
  dynamics: 30_000,
  favorites: 60_000,
  watchlater: 30_000,
  history: 30_000,
  live: 30_000,
}

const memoryCache = new Map()
const inflightRequests = new Map()
export const HISTORY_STORAGE_KEY = 'bewly_search_history'
export const DYNAMICS_TAB_STORAGE_KEY = 'bewly_dynamics_tab'
const USER_CACHE_KEY = 'bewly_user_cache'
const DYNAMIC_BASELINE_PREFIX = 'bewly_dyn_baseline_'
const DYNAMIC_UNREAD_PREFIX = 'bewly_dyn_unread_'
const MESSAGE_UNREAD_PREFIX = 'bewly_msg_unread_'
const MESSAGE_UNREAD_KEYS = ['reply', 'at', 'like', 'sys', 'dm']
const MAX_SEARCH_HISTORY = 20
const toCount = v => Math.max(0, Math.floor(Number(v ?? 0) || 0))
const DYNAMIC_FEED_FEATURES =
  'itemOpusStyle,listOnlyfans,opusBigCover,onlyfansVote,forwardListHidden,decorationCard,commentsNewVersion,onlyfansAssetsV2,ugcDelete,onlyfansQaCard'

function readCache(key, ttl) {
  const entry = memoryCache.get(key)
  if (!entry) return null
  if (Date.now() - entry.at > ttl) {
    memoryCache.delete(key)
    return null
  }
  return entry.value
}

function writeCache(key, value) {
  memoryCache.set(key, { value, at: Date.now() })
  return value
}

export function clearApiCache(prefix = '') {
  if (!prefix) {
    memoryCache.clear()
    return
  }
  for (const key of memoryCache.keys()) {
    if (key.startsWith(prefix)) memoryCache.delete(key)
  }
}

export function normalizeImageUrl(url, suffix = '') {
  if (!url || typeof url !== 'string') return ''
  let normalized = url.trim()
  if (normalized.startsWith('//')) normalized = 'https:' + normalized
  else if (normalized.startsWith('http://')) normalized = 'https://' + normalized.slice(7)
  if (suffix && normalized.includes('hdslb.com') && !normalized.includes('@')) {
    normalized += suffix
  }
  return normalized
}

export function getCsrfToken() {
  const match = (document.cookie || '').match(/(?:^|;\s*)bili_jct=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : ''
}

export function getCookieUid() {
  const match = (document.cookie || '').match(/(?:^|;\s*)DedeUserID=(\d+)/)
  return match ? Number(match[1]) : 0
}

function readLocalStorage(key, fallback) {
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    return new Promise(resolve => {
      chrome.storage.local.get({ [key]: fallback }, res => {
        resolve(res ? res[key] : fallback)
      })
    })
  }
  return Promise.resolve(fallback)
}

function writeLocalPatch(patch) {
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    return new Promise(resolve => {
      chrome.storage.local.set(patch, resolve)
    })
  }
  return Promise.resolve()
}

function writeLocalStorage(key, value) {
  return writeLocalPatch({ [key]: value })
}

export async function getCachedNavUser() {
  const cookieUid = getCookieUid()
  if (!cookieUid) return null
  const cached = await readLocalStorage(USER_CACHE_KEY, null)
  if (!cached || !cached.isLogin || Number(cached.mid) !== cookieUid) return null
  return cached
}

export async function saveCachedNavUser(user) {
  if (!user || !user.isLogin || !user.mid) {
    await writeLocalStorage(USER_CACHE_KEY, null)
    return
  }
  await writeLocalStorage(USER_CACHE_KEY, {
    isLogin: true,
    mid: Number(user.mid),
    uname: String(user.uname || ''),
    face: String(user.face || ''),
    money: Number(user.money ?? 0),
    bcoin: Number(user.bcoin ?? 0),
    isSenior: Boolean(user.isSenior),
    level: Number(user.level ?? 0),
    currentExp: Number(user.currentExp ?? 0),
    nextExp: Number(user.nextExp ?? 0),
    isVip: Boolean(user.isVip),
    vipLabel: String(user.vipLabel || ''),
  })
}

export function dynamicBaselineKey(mid) {
  return `${DYNAMIC_BASELINE_PREFIX}${mid}`
}

export function dynamicUnreadKey(mid) {
  return `${DYNAMIC_UNREAD_PREFIX}${mid}`
}

export function messageUnreadKey(mid) {
  return `${MESSAGE_UNREAD_PREFIX}${mid}`
}

export function normalizeMessageUnread(raw) {
  const counts = {}
  let messagesTotal = 0
  for (const key of MESSAGE_UNREAD_KEYS) {
    counts[key] = toCount(raw?.[key])
    messagesTotal += counts[key]
  }
  return { ...counts, messagesTotal }
}

async function getSavedMessageUnread(mid) {
  if (!mid) return null
  const stored = await readLocalStorage(messageUnreadKey(mid), null)
  if (!stored || typeof stored !== 'object') return null
  return { ...normalizeMessageUnread(stored), updatedAt: toCount(stored.updatedAt) }
}

export async function saveMessageUnread(mid, counts, { forceWrite = false } = {}) {
  if (!mid || !counts || typeof counts !== 'object') return null
  const next = normalizeMessageUnread(counts)
  const existing = await getSavedMessageUnread(mid)
  if (!forceWrite && existing && MESSAGE_UNREAD_KEYS.every(key => existing[key] === next[key])) {
    return existing
  }
  const record = { ...next, updatedAt: Math.max(Date.now(), (existing?.updatedAt || 0) + 1) }
  await writeLocalStorage(messageUnreadKey(mid), record)
  return record
}

function getCookieDynamicBaseline(mid) {
  if (!mid || typeof document === 'undefined') return ''
  const re = new RegExp(`(?:^|;\\s*)bp_t_offset_${mid}=([^;]+)`, 'g')
  let best = ''
  for (const match of (document.cookie || '').matchAll(re)) {
    const val = decodeURIComponent(match[1]).trim()
    if (val && (!best || compareNumericId(val, best) > 0)) best = val
  }
  return best
}

function writeCookieDynamicBaseline(mid, baseline) {
  if (!mid || !baseline || typeof document === 'undefined') return
  const value = encodeURIComponent(String(baseline).trim())
  const host = (typeof location !== 'undefined' && location.hostname) || ''
  const domainPart = host === 'bilibili.com' || host.endsWith('.bilibili.com') ? '; domain=.bilibili.com' : ''
  try {
    document.cookie = `bp_t_offset_${mid}=${value}; path=/${domainPart}; max-age=2592000; SameSite=Lax`
  } catch {
    // 忽略受限文档下的 cookie 写入异常
  }
}

export async function getDynamicBaseline(mid) {
  if (!mid) return ''
  const stored = await readLocalStorage(dynamicBaselineKey(mid), '')
  const localVal = typeof stored === 'string' ? stored.trim() : ''
  const cookieVal = getCookieDynamicBaseline(mid)
  if (cookieVal && (!localVal || compareNumericId(cookieVal, localVal) > 0)) {
    clearApiCache('unread:dynamics')
    await writeLocalStorage(dynamicBaselineKey(mid), cookieVal).catch(() => {})
    return cookieVal
  }
  return localVal
}

function compareNumericId(a, b) {
  const sa = String(a || '').trim()
  const sb = String(b || '').trim()
  if (!sa && !sb) return 0
  if (!sa) return -1
  if (!sb) return 1
  if (/^\d+$/.test(sa) && /^\d+$/.test(sb)) {
    const ba = BigInt(sa)
    const bb = BigInt(sb)
    return ba === bb ? 0 : ba > bb ? 1 : -1
  }
  return sa.localeCompare(sb)
}

export function pickLatestDynamicBaseline(a, b) {
  const sa = String(a || '').trim()
  const sb = String(b || '').trim()
  if (!sa) return sb
  if (!sb) return sa
  return compareNumericId(sa, sb) >= 0 ? sa : sb
}

export function normalizeDynamicsTab(tab) {
  return tab === 'all' ? 'all' : 'video'
}

export async function getSavedDynamicsTab() {
  const saved = await readLocalStorage(DYNAMICS_TAB_STORAGE_KEY, 'video')
  return normalizeDynamicsTab(saved)
}

export async function saveDynamicsTab(tab) {
  const next = normalizeDynamicsTab(tab)
  await writeLocalStorage(DYNAMICS_TAB_STORAGE_KEY, next)
  return next
}

function buildDynamicsFeedUrl(type = 'video') {
  const tz = new Date().getTimezoneOffset()
  return `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=${encodeURIComponent(type)}&timezone_offset=${tz}&features=${DYNAMIC_FEED_FEATURES}`
}

function normalizeJumpUrl(url, fallback = '') {
  if (!url || typeof url !== 'string') return fallback
  const trimmed = url.trim()
  if (!trimmed) return fallback
  if (trimmed.startsWith('//')) return 'https:' + trimmed
  if (trimmed.startsWith('http://')) return 'https://' + trimmed.slice(7)
  return trimmed
}

export async function saveDynamicBaseline(mid, baseline, unreadCount) {
  if (!mid) return
  const next = String(baseline || '').trim()
  const hasUnread = typeof unreadCount === 'number' && Number.isFinite(unreadCount)
  const normalizedUnread = hasUnread ? Math.max(0, Math.floor(unreadCount)) : undefined
  const patch = {}

  if (next) {
    const existing = await getDynamicBaseline(mid)
    if (existing && compareNumericId(next, existing) <= 0) {
      const cookieVal = getCookieDynamicBaseline(mid)
      if (!cookieVal || compareNumericId(existing, cookieVal) > 0) {
        writeCookieDynamicBaseline(mid, existing)
      }
    } else {
      writeCookieDynamicBaseline(mid, next)
      patch[dynamicBaselineKey(mid)] = next
    }
  }

  if (hasUnread) {
    patch[dynamicUnreadKey(mid)] = normalizedUnread
  }

  if (!Object.keys(patch).length) return
  await writeLocalPatch(patch)
}

export async function fetchDynamicsUpdateCount(baseline) {
  if (!baseline) return 0
  const json = await requestJson(
    `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all/update?type=all&update_baseline=${encodeURIComponent(baseline)}`,
    { cache: 'no-store' },
  )
  if (typeof json?.code === 'number' && json.code !== 0) {
    throw new Error(json.message || `Dynamics update API error ${json.code}`)
  }
  return Math.max(0, Number(json?.data?.update_num ?? 0))
}

const PROXY_ONLY_HOSTS = new Set(['s.search.bilibili.com', 'passport.bilibili.com'])

function shouldUseProxyFirst(url) {
  try {
    return PROXY_ONLY_HOSTS.has(new URL(url).hostname)
  } catch {
    return false
  }
}

async function fetchViaBackground(url, { method = 'GET', body, contentType, credentials = 'include', cache } = {}) {
  const payload = { type: 'bewly-api', url, method, body, contentType, credentials }
  if (cache) payload.cache = cache
  const result = await new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(
      payload,
      response => {
        if (chrome.runtime.lastError) reject(new Error(chrome.runtime.lastError.message))
        else resolve(response)
      },
    )
  })
  if (result?.ok) return result.data
  throw new Error(result?.status ? `HTTP ${result.status}` : 'Proxy request failed')
}

async function fetchDirect(url, { method = 'GET', body, contentType, credentials = 'include', cache } = {}) {
  const headers = { Accept: 'application/json, text/plain, */*' }
  if (contentType) headers['Content-Type'] = contentType
  const init = { method, credentials, headers }
  if (cache) init.cache = cache
  if (body !== undefined && method !== 'GET' && method !== 'HEAD') init.body = body
  const response = await fetch(url, init)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

export async function requestJson(url, options = {}) {
  const method = (options.method || 'GET').toUpperCase()
  const requestKey = (options.credentials || 'include') + ':' + url
  const isDedupable = method === 'GET'
  if (isDedupable && inflightRequests.has(requestKey)) {
    return inflightRequests.get(requestKey)
  }

  const run = async () => {
    const hasProxy = typeof chrome !== 'undefined' && typeof chrome.runtime?.sendMessage === 'function'
    const hasFetch = typeof fetch === 'function'

    if (shouldUseProxyFirst(url) && hasProxy) {
      try {
        return await fetchViaBackground(url, options)
      } catch {
        if (hasFetch) return fetchDirect(url, options)
        throw new Error('Request failed')
      }
    }

    // 对齐 Bilibili Evolved：支持 CORS 的 B 站接口优先页面直连，避免唤醒 Service Worker 与 IPC 开销
    if (hasFetch) {
      try {
        return await fetchDirect(url, options)
      } catch {
        if (hasProxy) return fetchViaBackground(url, options)
        throw new Error('Request failed')
      }
    }

    if (hasProxy) return fetchViaBackground(url, options)
    throw new Error('No fetch implementation available')
  }

  const promise = run()
  if (!isDedupable) return promise
  inflightRequests.set(requestKey, promise)
  try {
    return await promise
  } finally {
    if (inflightRequests.get(requestKey) === promise) inflightRequests.delete(requestKey)
  }
}

export async function fetchNavUser(force = false) {
  const key = 'nav'
  if (!force) {
    const cached = readCache(key, CACHE_TTL.nav)
    if (cached) return cached
  }
  const json = await requestJson('https://api.bilibili.com/x/web-interface/nav')
  const data = json?.data || {}
  const user = {
    isLogin: Boolean(data.isLogin),
    mid: data.mid || 0,
    uname: data.uname || '',
    face: normalizeImageUrl(data.face, '@160w_160h_1c.webp'),
    money: Number(data.money ?? 0),
    bcoin: Number(data.wallet?.bcoin_balance ?? 0),
    isSenior: Number(data.is_senior_member) === 1,
    level: Number(data.level_info?.current_level ?? 0),
    currentExp: Number(data.level_info?.current_exp ?? 0),
    nextExp: data.level_info?.next_exp === '--' ? 0 : Number(data.level_info?.next_exp ?? 0),
    isVip: Number(data.vipStatus) === 1,
    vipLabel: data.vip?.label?.text || (Number(data.vipStatus) === 1 ? '大会员' : ''),
  }
  saveCachedNavUser(user).catch(() => {})
  return writeCache(key, user)
}

export async function fetchNavStat(force = false) {
  const key = 'stat'
  if (!force) {
    const cached = readCache(key, CACHE_TTL.stat)
    if (cached) return cached
  }
  const json = await requestJson('https://api.bilibili.com/x/web-interface/nav/stat')
  const data = json?.data || {}
  return writeCache(key, {
    following: Number(data.following ?? 0),
    follower: Number(data.follower ?? 0),
    dynamicCount: Number(data.dynamic_count ?? 0),
  })
}

function isApiSuccess(settled) {
  const payload = settled?.status === 'fulfilled' ? settled.value : null
  return Boolean(
    payload &&
      typeof payload === 'object' &&
      !(typeof payload.code === 'number' && payload.code !== 0) &&
      payload.data &&
      typeof payload.data === 'object',
  )
}

export async function fetchMessageUnread(force = false, mid = 0, fallback = null) {
  const key = 'unread:messages'
  if (!force) {
    const cached = readCache(key, CACHE_TTL.unread)
    if (cached) return cached
  }
  const uid = mid || getCookieUid()
  const beforeSaved = uid ? await getSavedMessageUnread(uid) : null
  const baseUpdatedAt = beforeSaved?.updatedAt || 0

  const [msgFeed, whisper] = await Promise.allSettled([
    requestJson('https://api.bilibili.com/x/msgfeed/unread', { cache: 'no-store' }),
    requestJson(
      'https://api.vc.bilibili.com/session_svr/v1/session_svr/single_unread?build=0&mobi_app=web',
      { cache: 'no-store' },
    ),
  ])

  const feedOk = isApiSuccess(msgFeed)
  const whisperOk = isApiSuccess(whisper)
  if (!feedOk && !whisperOk) throw new Error('Message unread request failed')

  // 请求飞行期间若其他标签页已写入更新的消息未读快照，丢弃旧响应避免红点回滚
  if (uid) {
    const latestSaved = await getSavedMessageUnread(uid)
    if (latestSaved && latestSaved.updatedAt > baseUpdatedAt) {
      return writeCache(key, normalizeMessageUnread(latestSaved))
    }
  }

  const feedData = feedOk ? msgFeed.value.data : {}
  const whisperData = whisperOk ? whisper.value.data : {}
  const prev = fallback || beforeSaved || {}

  const result = normalizeMessageUnread({
    reply: feedOk ? feedData.reply : prev.reply,
    at: feedOk ? feedData.at : prev.at,
    like: feedOk ? feedData.like : prev.like,
    sys: feedOk ? feedData.sys_msg : prev.sys,
    dm: whisperOk
      ? toCount(whisperData.follow_unread) + toCount(whisperData.unfollow_unread)
      : prev.dm,
  })

  if (feedOk && whisperOk) {
    if (uid) saveMessageUnread(uid, result).catch(() => {})
    return writeCache(key, result)
  }
  return result
}

export async function fetchDynamicsUnread(force = false, mid = 0) {
  const key = 'unread:dynamics'
  if (!force) {
    const cached = readCache(key, CACHE_TTL.unread)
    if (cached !== null) return cached
  }
  const uid = mid || getCookieUid()
  const baseline = await getDynamicBaseline(uid)
  const dynUrl = baseline
    ? `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all/update?type=all&update_baseline=${encodeURIComponent(baseline)}`
    : buildDynamicsFeedUrl('all')

  const json = await requestJson(dynUrl, { cache: 'no-store' })
  if (typeof json?.code === 'number' && json.code !== 0) {
    throw new Error(json.message || `Dynamics unread API error ${json.code}`)
  }
  const dynData = json?.data || {}

  // 首次尚未建立基线时，记录当前最新动态 ID 作为初始基线，避免永久显示旧动态红点
  let dynamicsTotal = 0
  if (baseline) {
    dynamicsTotal = toCount(dynData.update_num)
    // 请求飞行期间若其他标签页已推进已读基线，避免旧响应把红点重新写回
    if (dynamicsTotal > 0 && uid) {
      const latestBaseline = await getDynamicBaseline(uid)
      if (latestBaseline && compareNumericId(latestBaseline, baseline) > 0) {
        dynamicsTotal = 0
      }
    }
  } else if (uid) {
    const initBaseline = dynData.update_baseline || dynData.items?.[0]?.id_str || ''
    if (initBaseline) saveDynamicBaseline(uid, initBaseline).catch(() => {})
  }

  return writeCache(key, dynamicsTotal)
}

export async function markDynamicsRead(mid, latestBaseline = '') {
  const uid = mid || getCookieUid()
  if (!uid) return
  clearApiCache('unread:dynamics')
  if (latestBaseline) {
    await saveDynamicBaseline(uid, latestBaseline, 0)
    return
  }
  try {
    const json = await requestJson(buildDynamicsFeedUrl('all'), { cache: 'no-store' })
    const baseline = json?.data?.update_baseline || json?.data?.items?.[0]?.id_str || ''
    if (baseline) await saveDynamicBaseline(uid, baseline, 0)
  } catch {
    // 静默忽略网络错误
  }
}

function searchRequest(url, personalized) {
  return requestJson(url, { credentials: personalized ? 'include' : 'omit' })
}

export async function fetchSearchDefault(personalized = true) {
  const key = 'searchDefault:' + personalized
  const cached = readCache(key, CACHE_TTL.searchDefault)
  if (cached) return cached
  try {
    const json = await searchRequest('https://api.bilibili.com/x/web-interface/wbi/search/default?web_location=333.337', personalized)
    const data = json?.data || {}
    return writeCache(key, {
      showName: data.show_name || '搜索视频、番剧或 UP 主',
      keyword: data.name || '',
      url: data.url || '',
    })
  } catch {
    return { showName: '搜索视频、番剧或 UP 主', keyword: '', url: '' }
  }
}

export async function fetchHotSearch(personalized = true) {
  const key = 'hotSearch:' + personalized
  const cached = readCache(key, CACHE_TTL.hotSearch)
  if (cached) return cached
  let list = []
  try {
    const json = await searchRequest('https://api.bilibili.com/x/web-interface/wbi/search/square?limit=10&platform=web&web_location=333.337', personalized)
    list = json?.data?.trending?.list || []
  } catch {
    const json = await searchRequest('https://s.search.bilibili.com/main/hotword', personalized)
    list = json?.list || []
  }
  const items = list.slice(0, 10).map((item, index) => ({
    rank: index + 1,
    keyword: item.keyword || item.show_name || '',
    showName: item.show_name || item.keyword || '',
  }))
  return writeCache(key, items)
}

export async function fetchSearchSuggest(term, personalized = true) {
  const clean = (term || '').trim()
  if (!clean) return []
  const keyword = encodeURIComponent(clean)
  let tags
  try {
    const json = await searchRequest(
      `https://api.bilibili.com/x/web-interface/suggest?term=${keyword}&highlight=0&spmid=333.337&web_location=333.337`,
      personalized,
    )
    if (json?.code !== 0 || json.data?.code !== 0) throw new Error('Suggestion request failed')
    tags = json.data.result?.tag
  } catch {
    const json = await searchRequest(
      `https://s.search.bilibili.com/main/suggest?term=${keyword}&main_ver=v1&highlight=`,
      personalized,
    )
    tags = json?.result?.tag
  }
  if (!Array.isArray(tags)) return []
  return tags.slice(0, 10).map(item => ({
    value: String(item.value || '').trim(),
  })).filter(item => item.value)
}

export async function getSearchHistory() {
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    const result = await new Promise(resolve => {
      chrome.storage.local.get({ [HISTORY_STORAGE_KEY]: [] }, resolve)
    })
    return Array.isArray(result?.[HISTORY_STORAGE_KEY]) ? result[HISTORY_STORAGE_KEY] : []
  }
  return []
}

export async function saveSearchHistory(keyword) {
  const clean = (keyword || '').trim()
  if (!clean) return getSearchHistory()
  const list = await getSearchHistory()
  const next = [clean, ...list.filter(item => item !== clean)].slice(0, MAX_SEARCH_HISTORY)
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    await new Promise(resolve => chrome.storage.local.set({ [HISTORY_STORAGE_KEY]: next }, resolve))
  }
  return next
}

export async function removeSearchHistoryItem(keyword) {
  const list = await getSearchHistory()
  const next = list.filter(item => item !== keyword)
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    await new Promise(resolve => chrome.storage.local.set({ [HISTORY_STORAGE_KEY]: next }, resolve))
  }
  return next
}

export async function clearSearchHistory() {
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    await new Promise(resolve => chrome.storage.local.set({ [HISTORY_STORAGE_KEY]: [] }, resolve))
  }
  return []
}

function extractOrigPreview(orig) {
  if (!orig || typeof orig !== 'object') return { title: '', cover: '' }
  const dyn = orig.modules?.module_dynamic || {}
  const major = dyn.major || {}
  const descText = (dyn.desc?.text || '').trim()
  if (major.archive) {
    return { title: major.archive.title || descText, cover: major.archive.cover || '' }
  }
  if (major.ugc_season) {
    return { title: major.ugc_season.title || descText, cover: major.ugc_season.cover || '' }
  }
  if (major.pgc) {
    return { title: major.pgc.title || descText, cover: major.pgc.cover || '' }
  }
  if (major.opus) {
    return {
      title: major.opus.title || descText || (major.opus.summary?.text || '').trim(),
      cover: major.opus.pics?.[0]?.url || '',
    }
  }
  if (major.article) {
    return { title: major.article.title || descText, cover: major.article.covers?.[0] || '' }
  }
  if (major.draw) {
    return { title: descText, cover: major.draw.items?.[0]?.src || '' }
  }
  if (major.live_rcmd?.content) {
    try {
      const info = JSON.parse(major.live_rcmd.content)?.live_play_info
      if (info) return { title: info.title || descText, cover: info.cover || '' }
    } catch {}
  }
  if (major.live) {
    return { title: major.live.title || descText, cover: major.live.cover || '' }
  }
  const card = major.courses || major.medialist || major.music || major.common
  if (card) {
    return { title: card.title || descText, cover: card.cover || '' }
  }
  if (major.blocked) {
    const bg = major.blocked.bg_img
    const cover = typeof bg === 'string' ? bg : (bg?.img_day || bg?.img_dark || '')
    return { title: descText || major.blocked.title || major.blocked.hint_message || '', cover }
  }
  return { title: descText, cover: '' }
}

export function parseDynamicItem(item) {
  if (!item || typeof item !== 'object' || item.visible === false) return null
  const author = item.modules?.module_author || {}
  const dyn = item.modules?.module_dynamic || {}
  const major = dyn.major || {}
  const descText = (dyn.desc?.text || '').trim()
  const fallbackUrl = item.id_str ? `https://t.bilibili.com/${item.id_str}` : 'https://t.bilibili.com/'
  const base = {
    id: item.id_str || major.archive?.bvid || String(Math.random()),
    bvid: '',
    aid: '',
    authorName: author.name || '',
    authorFace: normalizeImageUrl(author.face, '@64w_64h_1c.webp'),
    pubTime: author.pub_time || (author.pub_ts ? formatRelativeTime(author.pub_ts) : ''),
  }

  if (major.archive) {
    const archive = major.archive
    return {
      ...base,
      id: item.id_str || archive.bvid || base.id,
      kind: 'video',
      bvid: archive.bvid || '',
      aid: archive.aid || '',
      title: archive.title || descText || '无标题视频',
      cover: normalizeImageUrl(archive.cover, '@320w_200h_1c.webp'),
      duration: archive.duration_text || archive.badge?.text || '',
      url: normalizeJumpUrl(
        archive.jump_url,
        archive.bvid ? `https://www.bilibili.com/video/${archive.bvid}` : fallbackUrl,
      ),
    }
  }

  if (major.ugc_season) {
    const ugc = major.ugc_season
    return {
      ...base,
      kind: 'video',
      aid: ugc.aid || '',
      title: ugc.title || descText || '合集更新',
      cover: normalizeImageUrl(ugc.cover, '@320w_200h_1c.webp'),
      duration: ugc.duration_text || ugc.badge?.text || '合集',
      url: normalizeJumpUrl(
        ugc.jump_url,
        ugc.aid ? `https://www.bilibili.com/video/av${ugc.aid}` : fallbackUrl,
      ),
    }
  }

  if (major.pgc) {
    const pgc = major.pgc
    return {
      ...base,
      kind: 'video',
      title: pgc.title || descText || '番剧更新',
      cover: normalizeImageUrl(pgc.cover, '@320w_200h_1c.webp'),
      duration: pgc.badge?.text || '番剧',
      url: normalizeJumpUrl(
        pgc.jump_url,
        pgc.epid ? `https://www.bilibili.com/bangumi/play/ep${pgc.epid}` : fallbackUrl,
      ),
    }
  }

  if (major.blocked) {
    const blocked = major.blocked
    const bg = blocked.bg_img
    const cover = typeof bg === 'string' ? bg : (bg?.img_day || bg?.img_dark || '')
    return {
      ...base,
      kind: 'post',
      title: descText || blocked.title || blocked.hint_message || '充电专属动态',
      cover: normalizeImageUrl(cover, '@320w_200h_1c.webp'),
      duration: blocked.blocked_type === 3 ? '充电专属' : '动态',
      url: normalizeJumpUrl(blocked.jump_url, fallbackUrl),
    }
  }

  if (major.opus) {
    const opus = major.opus
    const summaryText = (opus.summary?.text || '').trim()
    return {
      ...base,
      kind: 'post',
      title: opus.title || descText || summaryText.slice(0, 60) || '动态更新',
      cover: normalizeImageUrl(opus.pics?.[0]?.url || '', '@320w_200h_1c.webp'),
      duration: item.type === 'DYNAMIC_TYPE_ARTICLE' ? '专栏' : '动态',
      url: normalizeJumpUrl(opus.jump_url, fallbackUrl),
    }
  }

  if (major.article) {
    const article = major.article
    return {
      ...base,
      kind: 'post',
      title: article.title || descText || '专栏更新',
      cover: normalizeImageUrl(article.covers?.[0] || '', '@320w_200h_1c.webp'),
      duration: '专栏',
      url: normalizeJumpUrl(article.jump_url, fallbackUrl),
    }
  }

  if (major.draw) {
    return {
      ...base,
      kind: 'post',
      title: descText.slice(0, 60) || '图片动态',
      cover: normalizeImageUrl(major.draw.items?.[0]?.src || '', '@320w_200h_1c.webp'),
      duration: '动态',
      url: fallbackUrl,
    }
  }

  if (major.live_rcmd?.content) {
    let info = null
    try {
      info = JSON.parse(major.live_rcmd.content)?.live_play_info || null
    } catch {}
    if (info) {
      return {
        ...base,
        kind: 'post',
        title: info.title || descText || '正在直播',
        cover: normalizeImageUrl(info.cover || '', '@320w_200h_1c.webp'),
        duration: '直播',
        url: normalizeJumpUrl(info.link, fallbackUrl),
      }
    }
  }

  if (major.live) {
    const live = major.live
    return {
      ...base,
      kind: 'post',
      title: live.title || descText || '直播动态',
      cover: normalizeImageUrl(live.cover || '', '@320w_200h_1c.webp'),
      duration: live.badge?.text || '直播',
      url: normalizeJumpUrl(live.jump_url, fallbackUrl),
    }
  }

  const card = major.courses || major.medialist || major.music || major.common
  if (card) {
    const badge =
      card.badge?.text ||
      (major.courses ? '课堂' : major.music ? '音频' : major.medialist ? '播单' : '动态')
    return {
      ...base,
      kind: 'post',
      title: card.title || descText || '动态更新',
      cover: normalizeImageUrl(card.cover || '', '@320w_200h_1c.webp'),
      duration: badge,
      url: normalizeJumpUrl(card.jump_url, fallbackUrl),
    }
  }

  if (item.orig) {
    const orig = extractOrigPreview(item.orig)
    const title =
      descText && descText !== '转发动态'
        ? descText.slice(0, 60)
        : orig.title
          ? `转发：${orig.title.slice(0, 56)}`
          : '转发动态'
    return {
      ...base,
      kind: 'post',
      title,
      cover: normalizeImageUrl(orig.cover, '@320w_200h_1c.webp'),
      duration: '转发',
      url: fallbackUrl,
    }
  }

  const additional = dyn.additional || {}
  const extraTitle =
    additional.reserve?.title ||
    additional.vote?.desc ||
    additional.ugc?.title ||
    additional.common?.title ||
    additional.goods?.items?.[0]?.name ||
    ''
  const extraCover = additional.ugc?.cover || additional.common?.cover || ''
  const fallbackTitle = (descText || extraTitle || author.pub_action || '').trim()
  if (fallbackTitle || item.id_str) {
    return {
      ...base,
      kind: 'post',
      title: (fallbackTitle || '动态更新').slice(0, 60),
      cover: normalizeImageUrl(extraCover, '@320w_200h_1c.webp'),
      duration: additional.reserve ? '预约' : additional.vote ? '投票' : '动态',
      url: fallbackUrl,
    }
  }

  return null
}

export async function fetchDynamics(type = 'video', force = false) {
  const feedType = type || 'video'
  const key = `dynamics:${feedType}`
  if (!force) {
    const cached = readCache(key, CACHE_TTL.dynamics)
    if (cached) return cached
  }
  const json = await requestJson(buildDynamicsFeedUrl(feedType), { cache: 'no-store' })
  if (typeof json?.code === 'number' && json.code !== 0) {
    throw new Error(json.message || `Dynamics API error ${json.code}`)
  }
  const rawItems = json?.data?.items || []
  const latestBaseline = json?.data?.update_baseline || rawItems[0]?.id_str || ''
  const items = rawItems.map(parseDynamicItem).filter(Boolean).slice(0, 20)

  return writeCache(key, { items, baseline: latestBaseline })
}

export async function fetchFavoriteFolders(mid, force = false) {
  if (!mid) return []
  const key = `favorites:folders:${mid}`
  if (!force) {
    const cached = readCache(key, CACHE_TTL.favorites)
    if (cached) return cached
  }
  const json = await requestJson(
    `https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(mid)}`,
  )
  const folders = (json?.data?.list || []).map(folder => ({
    id: folder.id,
    title: folder.title || '默认收藏夹',
    count: Number(folder.media_count ?? 0),
  }))
  return writeCache(key, folders)
}

export async function fetchFavoriteItems(mediaId, force = false) {
  if (!mediaId) return []
  const key = `favorites:items:${mediaId}`
  if (!force) {
    const cached = readCache(key, CACHE_TTL.favorites)
    if (cached) return cached
  }
  const json = await requestJson(
    `https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(mediaId)}&pn=1&ps=20&platform=web`,
  )
  const items = (json?.data?.medias || []).map(media => ({
    id: media.id,
    bvid: media.bvid || '',
    title: media.title || '',
    cover: normalizeImageUrl(media.cover, '@320w_200h_1c.webp'),
    duration: formatDuration(media.duration),
    authorName: media.upper?.name || '',
    url: media.bvid
      ? `https://www.bilibili.com/video/${media.bvid}`
      : `https://www.bilibili.com/video/av${media.id}`,
  }))
  return writeCache(key, items)
}

export async function fetchWatchLater(force = false) {
  const key = 'watchlater'
  if (!force) {
    const cached = readCache(key, CACHE_TTL.watchlater)
    if (cached) return cached
  }
  const json = await requestJson('https://api.bilibili.com/x/v2/history/toview/web')
  const items = (json?.data?.list || []).slice(0, 24).map(item => ({
    aid: item.aid,
    bvid: item.bvid || '',
    title: item.title || '',
    cover: normalizeImageUrl(item.pic, '@320w_200h_1c.webp'),
    duration: formatDuration(item.duration),
    progressPercent: calcProgressPercent(item.progress, item.duration),
    authorName: item.owner?.name || '',
    url: item.bvid
      ? `https://www.bilibili.com/list/watchlater?bvid=${item.bvid}`
      : `https://www.bilibili.com/list/watchlater?oid=${item.aid}`,
  }))
  return writeCache(key, items)
}

export async function removeWatchLater(aid) {
  const csrf = getCsrfToken()
  if (!csrf || !aid) return false
  const body = new URLSearchParams({ aid: String(aid), csrf }).toString()
  const json = await requestJson('https://api.bilibili.com/x/v2/history/toview/del', {
    method: 'POST',
    body,
    contentType: 'application/x-www-form-urlencoded',
  })
  if (json?.code === 0) {
    clearApiCache('watchlater')
    return true
  }
  return false
}

export async function fetchHistory(force = false) {
  const key = 'history'
  if (!force) {
    const cached = readCache(key, CACHE_TTL.history)
    if (cached) return cached
  }
  const json = await requestJson('https://api.bilibili.com/x/web-interface/history/cursor?ps=30&type=all')
  const items = (json?.data?.list || []).map(item => {
    const hist = item.history || {}
    let url = item.uri || ''
    if (!url) {
      if (hist.bvid) url = `https://www.bilibili.com/video/${hist.bvid}`
      else if (hist.business === 'pgc' && hist.epid) url = `https://www.bilibili.com/bangumi/play/ep${hist.epid}`
      else if (hist.business === 'live' && hist.oid) url = `https://live.bilibili.com/${hist.oid}`
      else if (hist.business === 'article' && hist.oid) url = `https://www.bilibili.com/read/cv${hist.oid}`
      else url = 'https://www.bilibili.com/account/history'
    }
    const cover = item.cover || item.covers?.[0] || ''
    return {
      id: `${hist.business || 'v'}-${hist.oid || hist.bvid || item.view_at}`,
      bvid: hist.bvid || '',
      title: item.title || '',
      cover: normalizeImageUrl(cover, '@320w_200h_1c.webp'),
      authorName: item.author_name || '',
      badge: item.badge || '',
      duration: formatDuration(item.duration),
      progressText: formatHistoryProgress(item.progress, item.duration),
      progressPercent: calcProgressPercent(item.progress, item.duration),
      viewTime: formatRelativeTime(item.view_at),
      url,
    }
  })
  return writeCache(key, items)
}

export async function fetchLiveFollowing(force = false) {
  const key = 'live'
  if (!force) {
    const cached = readCache(key, CACHE_TTL.live)
    if (cached) return cached
  }
  const json = await requestJson(
    'https://api.live.bilibili.com/xlive/web-ucenter/user/following?page=1&page_size=24&ignoreRecord=1&hit_ab=true',
  )
  const items = (json?.data?.list || [])
    .filter(item => Number(item.live_status) === 1)
    .slice(0, 12)
    .map(item => ({
      roomid: item.roomid,
      uname: item.uname || '',
      title: item.title || '',
      face: normalizeImageUrl(item.face, '@96w_96h_1c.webp'),
      area: item.area_name_v2 || '',
      url: `https://live.bilibili.com/${item.roomid}`,
    }))
  return writeCache(key, items)
}

export async function logoutBilibili() {
  const csrf = getCsrfToken()
  if (!csrf) return false
  const body = new URLSearchParams({ biliCSRF: csrf }).toString()
  const json = await requestJson('https://passport.bilibili.com/login/exit/v2', {
    method: 'POST',
    body,
    contentType: 'application/x-www-form-urlencoded',
  })
  if (json?.code === 0) {
    saveCachedNavUser(null).catch(() => {})
    return true
  }
  return false
}

export function formatDuration(seconds) {
  const total = Number(seconds)
  if (!Number.isFinite(total) || total <= 0) return ''
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = Math.floor(total % 60)
  const pad = n => String(n).padStart(2, '0')
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`
}

export function calcProgressPercent(progress, duration) {
  const p = Number(progress)
  const d = Number(duration)
  if (p === -1) return 100
  if (!Number.isFinite(p) || !Number.isFinite(d) || d <= 0 || p <= 0) return 0
  return Math.min(100, Math.max(4, Math.round((p / d) * 100)))
}

export function formatHistoryProgress(progress, duration) {
  const p = Number(progress)
  if (p === -1) return '已看完'
  if (!Number.isFinite(p) || p <= 0) return ''
  if (Number(duration) > 0) return `${formatDuration(p)} / ${formatDuration(duration)}`
  return formatDuration(p)
}

export function formatRelativeTime(unixSec) {
  const ts = Number(unixSec)
  if (!Number.isFinite(ts) || ts <= 0) return ''
  const date = new Date(ts * 1000)
  const now = new Date()
  const pad = n => String(n).padStart(2, '0')
  const hm = `${pad(date.getHours())}:${pad(date.getMinutes())}`
  if (date.toDateString() === now.toDateString()) return `今天 ${hm}`
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (date.toDateString() === yesterday.toDateString()) return `昨天 ${hm}`
  return `${date.getMonth() + 1}-${date.getDate()} ${hm}`
}
