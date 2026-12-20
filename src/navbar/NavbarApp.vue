<script setup>
import { leavePanel, markPanelEnter } from './panelMotion.js'
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import IconSvg from './IconSvg.vue'
import SearchBar from './SearchBar.vue'
import UserCard from './UserCard.vue'
import FeedPopovers from './FeedPopovers.vue'
import { clampPanelToViewport } from './viewport.js'
import { LEFT_NAV_CONFIG, RIGHT_NAV_CONFIG } from './data.js'
import {
  addWatchLater,
  clearApiCache,
  dynamicBaselineKey,
  fetchDynamics,
  fetchFavoriteFolders,
  fetchFavoriteItems,
  fetchHistory,
  fetchLiveFollowing,
  fetchNavStat,
  fetchNavUser,
  fetchUnreadCounts,
  fetchWatchLater,
  getCachedNavUser,
  getCookieUid,
  markDynamicsRead,
  removeWatchLater,
  saveDynamicBaseline,
} from '../api.js'

const props = defineProps({
  state: { type: Object, required: true },
})

const BLANK_IDS = new Set(['blank1', 'blank2', 'blank3', 'blank4'])
const OPEN_DELAY_MS = 200
const CLOSE_DELAY_MS = 200
const SWITCH_DELAY_MS = 130

const headerRef = ref(null)
const activePanel = ref(null)
const panelLoading = reactive({
  dynamics: false,
  favorites: false,
  watchlater: false,
  history: false,
  live: false,
})
const requestSeq = {
  dynamics: 0,
  favorites: 0,
  favItems: 0,
  watchlater: 0,
  history: 0,
  live: 0,
}
const authResolving = ref(Boolean(getCookieUid()))
const dynamicsTab = ref('video')
const dynamics = ref([])
const favFolders = ref([])
const activeFavId = ref(null)
const favItems = ref([])
const watchlater = ref([])
const history = ref([])
const liveList = ref([])
const addedWatchLater = reactive({})

const user = reactive({
  isLogin: false,
  mid: 0,
  uname: '',
  face: '',
  money: 0,
  bcoin: 0,
  level: 0,
  isSenior: false,
  currentExp: 0,
  nextExp: 0,
  isVip: false,
  vipLabel: '',
})

const stat = ref(null)
const unread = reactive({
  reply: 0,
  at: 0,
  like: 0,
  sys: 0,
  dm: 0,
  messagesTotal: 0,
  dynamicsTotal: 0,
})

let openTimer = null
let closeTimer = null
let idleTimer = null

const hiddenSet = computed(() => new Set(props.state.settings.hiddenItems || []))

const visibleItems = computed(() =>
  (props.state.settings.itemOrder || [])
    .filter(id => !hiddenSet.value.has(id))
    .map(id => {
      if (BLANK_IDS.has(id)) return { id, kind: 'blank' }
      if (id === 'search') return { id, kind: 'search' }
      if (LEFT_NAV_CONFIG[id]) return { id, kind: 'nav', ...LEFT_NAV_CONFIG[id] }
      if (RIGHT_NAV_CONFIG[id]) return { id, kind: 'action', ...RIGHT_NAV_CONFIG[id] }
      return null
    })
    .filter(Boolean),
)

const linkTarget = computed(() => (props.state.settings.openInNewTab ? '_blank' : '_self'))

const isTransparent = computed(
  () => props.state.hasBanner && props.state.settings.transparentOnBanner,
)

const isFixed = computed(
  () => props.state.site.allowGlobalFixed && props.state.settings.globalFixed,
)

const rootClasses = computed(() => ({
  'is-dark': props.state.isDark,
  'is-transparent': isTransparent.value,
  'is-fixed': isFixed.value,
  'is-static': !isFixed.value,
  'is-shadow': props.state.settings.shadow,
  'is-hidden': props.state.isHiddenFullscreen,
}))

const rootStyle = computed(() => ({
  '--bh-height': `${props.state.settings.height || 54}px`,
  '--bh-bounds-padding': `${props.state.settings.paddingPercent ?? 4}%`,
  '--bh-search-width': `${props.state.settings.searchBarWidth ?? 22}vw`,
}))

function rightHref(id) {
  if (id === 'userInfo') {
    return user.isLogin ? `https://space.bilibili.com/${user.mid}` : 'https://passport.bilibili.com/login'
  }
  if (id === 'favorites' && user.mid) {
    return `https://space.bilibili.com/${user.mid}/favlist`
  }
  return RIGHT_NAV_CONFIG[id]?.href || 'https://www.bilibili.com/'
}

function rightBadge(id) {
  if (!user.isLogin) return 0
  if (id === 'messages') return unread.messagesTotal
  if (id === 'dynamics') return unread.dynamicsTotal
  return 0
}

function cancelOpen() {
  clearTimeout(openTimer)
  openTimer = null
}

function cancelClose() {
  clearTimeout(closeTimer)
  closeTimer = null
}

const USER_PANEL_WIDTH = 300
const VIEWPORT_MARGIN = 12

function setItemPanelVars(item, width, shift) {
  const widthVal = `${width}px`
  const shiftVal = `${shift || 0}px`
  if (item.style.getPropertyValue('--bh-panel-width') !== widthVal) {
    item.style.setProperty('--bh-panel-width', widthVal)
  }
  if (item.style.getPropertyValue('--bh-panel-shift') !== shiftVal) {
    item.style.setProperty('--bh-panel-shift', shiftVal)
  }
}

function prepareUserPanelPosition() {
  const item = headerRef.value?.querySelector?.('.bh-item[data-bh-trigger="userInfo"]')
  if (!item || typeof item.getBoundingClientRect !== 'function') return false
  const vw = window.innerWidth || document.documentElement?.clientWidth || 0
  const rect = item.getBoundingClientRect()
  if (!vw || !rect.width) return false
  const width = Math.min(USER_PANEL_WIDTH, Math.max(0, vw - VIEWPORT_MARGIN * 2))
  const center = rect.left + rect.width / 2
  let shift = 0
  const right = center + width / 2
  const left = center - width / 2
  if (right > vw - VIEWPORT_MARGIN) shift = vw - VIEWPORT_MARGIN - right
  if (left + shift < VIEWPORT_MARGIN) shift = VIEWPORT_MARGIN - left
  setItemPanelVars(item, width, Math.round(shift))
  return true
}

function clampOpenPanel() {
  nextTick(() => {
    const panelEl = headerRef.value?.querySelector?.('.bh-item.is-open .bh-panel')
    if (!panelEl) return
    const width = panelEl.offsetWidth
    const shift = clampPanelToViewport(panelEl)
    setItemPanelVars(panelEl.parentElement, width || panelEl.offsetWidth, shift)
  })
}

function setActivePanel(next) {
  if (activePanel.value === next) return
  if (next && !activePanel.value) {
    document.addEventListener('keydown', onKeydown)
    window.addEventListener('resize', clampOpenPanel)
  } else if (!next && activePanel.value) {
    document.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', clampOpenPanel)
  }
  const prepared = next === 'userInfo' && prepareUserPanelPosition()
  activePanel.value = next
  if (next && !prepared) clampOpenPanel()
}

function scheduleClose(event) {
  cancelOpen()
  // Passing over another trigger must not postpone the original panel's exit.
  if (!activePanel.value || closeTimer !== null) return
  const switching = event.relatedTarget?.closest?.('[data-bh-trigger]')
  closeTimer = setTimeout(() => {
    closeTimer = null
    setActivePanel(null)
  }, switching ? SWITCH_DELAY_MS : CLOSE_DELAY_MS)
}

function openPanelImmediate(id) {
  cancelOpen()
  cancelClose()
  if (activePanel.value === id) return
  setActivePanel(id)
  loadPanelData(id, false)
}

function scheduleOpen(id) {
  if (activePanel.value === id) {
    cancelClose()
    cancelOpen()
    return
  }
  cancelOpen()
  openTimer = setTimeout(() => {
    openTimer = null
    openPanelImmediate(id)
  }, OPEN_DELAY_MS)
}

function togglePanelByKey(id, event) {
  if (event.key === 'ArrowDown' || event.key === ' ') {
    event.preventDefault()
    if (activePanel.value === id) {
      cancelOpen()
      cancelClose()
      setActivePanel(null)
    } else {
      openPanelImmediate(id)
    }
  }
}

function onDynamicsRead() {
  unread.dynamicsTotal = 0
  if (user.isLogin || getCookieUid()) {
    markDynamicsRead(user.mid || getCookieUid())
  }
}

function onLocalStorageChange(changes, area) {
  if (area !== 'local') return
  const uid = user.mid || getCookieUid()
  if (uid && changes[dynamicBaselineKey(uid)]) {
    unread.dynamicsTotal = 0
  }
}

async function hydrateCachedUser() {
  try {
    const cached = await getCachedNavUser()
    if (cached) {
      Object.assign(user, cached)
      authResolving.value = false
    }
  } catch {
    // 忽略缓存读取异常，后续网络刷新兜底
  }
}

async function loadInitialUser() {
  try {
    const info = await fetchNavUser()
    Object.assign(user, info)
    authResolving.value = false
    if (info.isLogin) {
      if (props.state.site.isDynamic) {
        unread.dynamicsTotal = 0
        await markDynamicsRead(info.mid)
      }
      const counts = await fetchUnreadCounts(false, info.mid)
      Object.assign(unread, counts)
      if (props.state.site.isDynamic) unread.dynamicsTotal = 0
    }
  } catch {
    authResolving.value = false
  }
}

async function loadPanelData(panel, force = false) {
  if (!panel || panel === 'categories' || panel === 'upload') return
  if (panel === 'messages') {
    if (!user.isLogin) return
    try {
      const counts = await fetchUnreadCounts(force, user.mid)
      Object.assign(unread, counts)
    } catch {}
    return
  }
  if (panel === 'userInfo') {
    if (!user.isLogin) return
    try {
      stat.value = await fetchNavStat(force)
    } catch {}
    return
  }
  if (!user.isLogin) return

  if (panel === 'dynamics') {
    const seq = ++requestSeq.dynamics
    const tab = dynamicsTab.value
    unread.dynamicsTotal = 0
    panelLoading.dynamics = true
    try {
      const result = await fetchDynamics(tab, force)
      if (requestSeq.dynamics === seq && dynamicsTab.value === tab) {
        dynamics.value = result.items || []
        const uid = user.mid || getCookieUid()
        if (uid && result.baseline) {
          clearApiCache('unread')
          saveDynamicBaseline(uid, result.baseline).catch(() => {})
        }
      }
    } catch {
      // 接口失败时不阻塞页面
    } finally {
      if (requestSeq.dynamics === seq) panelLoading.dynamics = false
    }
    return
  }

  if (panel === 'favorites') {
    const seq = ++requestSeq.favorites
    const startItemSeq = requestSeq.favItems
    panelLoading.favorites = true
    let delegated = false
    try {
      const folders = await fetchFavoriteFolders(user.mid, force)
      if (requestSeq.favorites !== seq) return
      favFolders.value = folders
      if (folders.length) {
        const targetId =
          activeFavId.value && folders.some(f => f.id === activeFavId.value)
            ? activeFavId.value
            : folders[0].id
        activeFavId.value = targetId
        delegated = true
        await loadFavoriteFolderItems(targetId, force)
      } else {
        favItems.value = []
      }
    } catch {
      // 接口失败时不阻塞页面
    } finally {
      if (!delegated && requestSeq.favorites === seq && requestSeq.favItems === startItemSeq) {
        panelLoading.favorites = false
      }
    }
    return
  }

  if (panel === 'watchlater') {
    const seq = ++requestSeq.watchlater
    panelLoading.watchlater = true
    try {
      const list = await fetchWatchLater(force)
      if (requestSeq.watchlater === seq) watchlater.value = list
    } catch {
      // 接口失败时不阻塞页面
    } finally {
      if (requestSeq.watchlater === seq) panelLoading.watchlater = false
    }
    return
  }

  if (panel === 'history') {
    const seq = ++requestSeq.history
    panelLoading.history = true
    try {
      const list = await fetchHistory(force)
      if (requestSeq.history === seq) history.value = list
    } catch {
      // 接口失败时不阻塞页面
    } finally {
      if (requestSeq.history === seq) panelLoading.history = false
    }
    return
  }

  if (panel === 'live') {
    const seq = ++requestSeq.live
    panelLoading.live = true
    try {
      const list = await fetchLiveFollowing(force)
      if (requestSeq.live === seq) liveList.value = list
    } catch {
      // 接口失败时不阻塞页面
    } finally {
      if (requestSeq.live === seq) panelLoading.live = false
    }
  }
}

async function loadFavoriteFolderItems(folderId, force = false) {
  const itemSeq = ++requestSeq.favItems
  panelLoading.favorites = true
  try {
    const items = await fetchFavoriteItems(folderId, force)
    if (requestSeq.favItems === itemSeq && activeFavId.value === folderId) {
      favItems.value = items
    }
  } catch {
    if (requestSeq.favItems === itemSeq && activeFavId.value === folderId) {
      favItems.value = []
    }
  } finally {
    if (requestSeq.favItems === itemSeq) panelLoading.favorites = false
  }
}

async function onChangeDynamicsTab(tab) {
  if (dynamicsTab.value === tab) return
  dynamicsTab.value = tab
  await loadPanelData('dynamics', false)
}

async function onSelectFavFolder(folderId) {
  if (activeFavId.value === folderId) return
  activeFavId.value = folderId
  favItems.value = []
  await loadFavoriteFolderItems(folderId, false)
}

async function onAddWatchLater(bvid) {
  if (!bvid || addedWatchLater[bvid]) return
  const ok = await addWatchLater(bvid)
  if (ok) addedWatchLater[bvid] = true
}

async function onRemoveWatchLater(aid) {
  const ok = await removeWatchLater(aid)
  if (ok) watchlater.value = watchlater.value.filter(item => item.aid !== aid)
}

function onKeydown(event) {
  if (event.key === 'Escape' && activePanel.value) {
    setActivePanel(null)
  }
}

onMounted(() => {
  hydrateCachedUser()
  chrome.storage?.onChanged?.addListener?.(onLocalStorageChange)
  if (typeof requestIdleCallback === 'function') {
    idleTimer = requestIdleCallback(() => loadInitialUser())
  } else {
    idleTimer = setTimeout(() => loadInitialUser(), 80)
  }
})

onBeforeUnmount(() => {
  cancelOpen()
  cancelClose()
  window.removeEventListener('resize', clampOpenPanel)
  document.removeEventListener('keydown', onKeydown)
  if (chrome.runtime?.id) {
    chrome.storage?.onChanged?.removeListener?.(onLocalStorageChange)
  }
  if (typeof cancelIdleCallback === 'function' && idleTimer) {
    cancelIdleCallback(idleTimer)
  } else {
    clearTimeout(idleTimer)
  }
})
</script>

<template>
  <header ref="headerRef" class="bh-root" :class="rootClasses" :style="rootStyle" aria-label="BewlyHeader 自定义导航栏">
    <nav class="bh-bar">
      <div class="bh-pad bh-left-pad" aria-hidden="true"></div>
      <div class="bh-items">
      <template v-for="item in visibleItems" :key="item.id">
        <!-- 弹性空白 1/2/3 -->
        <div v-if="item.kind === 'blank'" class="bh-blank" :data-blank="item.id" aria-hidden="true"></div>

        <!-- 搜索框 -->
        <div v-else-if="item.kind === 'search'" class="bh-search-slot">
          <SearchBar :personalized="state.settings.personalizedSearch" :open-in-new-tab="state.settings.openInNewTab" :is-video-page="state.site.isVideo" />
        </div>

        <!-- 文本导航项（首页/分区/番剧/直播/排行榜等） -->
        <div
          v-else-if="item.kind === 'nav'"
          class="bh-item"
          :class="{ 'is-open': activePanel === item.id }"
          @mouseenter="item.hasPanel && scheduleOpen(item.id)"
          :data-bh-trigger="item.hasPanel ? item.id : null"
          @mouseleave="item.hasPanel && scheduleClose($event)"
        >
          <a
            class="bh-nav-trigger"
            :class="{ 'bh-logo-trigger': item.id === 'logo' }"
            :href="item.href"
            :target="linkTarget"
            @keydown="item.hasPanel && togglePanelByKey(item.id, $event)"
          >
            <span v-if="item.id === 'logo'" class="bh-logo-icon">
              <IconSvg name="logo" :size="22" />
            </span>
            <span>{{ item.label }}</span>
            <IconSvg v-if="item.hasPanel" name="chevron" :size="13" class="bh-caret" />
          </a>

          <Transition :css="false" @before-enter="markPanelEnter" @leave="leavePanel">
            <FeedPopovers
              v-if="item.hasPanel && activePanel === item.id"
              :panel="item.id"
              :user="user"
              :unread="unread"
              :target="linkTarget"
              :loading="Boolean(panelLoading[item.id])"
              :live-list="liveList"
              @refresh="loadPanelData($event, true)"
            />
          </Transition>
        </div>

        <!-- 图标功能项（头像/大会员/消息/动态/收藏/稍后再看/历史/投稿） -->
        <div
          v-else
          class="bh-item"
          :class="{ 'is-open': activePanel === item.id }"
          @mouseenter="item.hasPanel && scheduleOpen(item.id)"
          :data-bh-trigger="item.hasPanel ? item.id : null"
          @mouseleave="item.hasPanel && scheduleClose($event)"
        >
          <a
            v-if="item.id === 'userInfo'"
            class="bh-avatar-btn"
            :class="{ 'has-face': user.isLogin && user.face }"
            :href="rightHref('userInfo')"
            :target="user.isLogin ? linkTarget : '_self'"
            :aria-label="user.isLogin ? user.uname : authResolving ? null : '登录 B 站'"
            @keydown="togglePanelByKey('userInfo', $event)"
          >
            <img v-if="user.isLogin && user.face" class="bh-avatar-img" :src="user.face" :alt="user.uname" referrerpolicy="no-referrer" />
            <span v-else-if="authResolving" class="bh-avatar-skeleton" aria-hidden="true"></span>
            <span v-else class="bh-avatar-login">登录</span>
          </a>

          <a
            v-else-if="item.id === 'upload'"
            class="bh-upload-btn"
            :class="{ 'is-icon-only': state.settings.hideRightText }"
            :href="rightHref('upload')"
            :target="linkTarget"
            aria-label="投稿"
            @keydown="togglePanelByKey('upload', $event)"
          >
            <IconSvg name="upload" :size="16" />
            <span v-if="!state.settings.hideRightText">投稿</span>
          </a>

          <a
            v-else
            class="bh-right-trigger"
            :class="{ 'is-icon-only': state.settings.hideRightText }"
            :href="rightHref(item.id)"
            :target="linkTarget"
            :aria-label="item.label"
            @click="item.id === 'dynamics' && onDynamicsRead()"
            @keydown="item.hasPanel && togglePanelByKey(item.id, $event)"
          >
            <span class="bh-right-icon">
              <IconSvg :name="item.id" :size="20" />
            </span>
            <span v-if="!state.settings.hideRightText" class="bh-right-label">{{ item.label }}</span>
            <span v-if="rightBadge(item.id) > 0" class="bh-badge">
              {{ rightBadge(item.id) > 99 ? '99+' : rightBadge(item.id) }}
            </span>
          </a>

          <Transition :css="false" @before-enter="markPanelEnter" @leave="leavePanel">
            <UserCard
              v-if="item.id === 'userInfo' && activePanel === 'userInfo'"
              :user="user"
              :stat="stat"
              :theme="state.settings.theme"
              :dark="state.isDark"
              :target="linkTarget"
            />
            <FeedPopovers
              v-else-if="item.hasPanel && activePanel === item.id"
              :panel="item.id"
              :user="user"
              :unread="unread"
              :target="linkTarget"
              :loading="Boolean(panelLoading[item.id])"
              :dynamics-tab="dynamicsTab"
              :dynamics="dynamics"
              :fav-folders="favFolders"
              :active-fav-id="activeFavId"
              :fav-items="favItems"
              :watchlater="watchlater"
              :history="history"
              :added-watch-later="addedWatchLater"
              @change-dynamics-tab="onChangeDynamicsTab"
              @select-fav-folder="onSelectFavFolder"
              @refresh="loadPanelData($event, true)"
              @add-watchlater="onAddWatchLater"
              @remove-watchlater="onRemoveWatchLater"
            />
          </Transition>
        </div>
      </template>
      </div>
      <div class="bh-pad bh-right-pad" aria-hidden="true"></div>
    </nav>
  </header>
</template>
