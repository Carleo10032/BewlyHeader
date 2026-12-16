<script setup>
import { computed, ref } from 'vue'
import IconSvg from './IconSvg.vue'
import CategoryIconsSprite from './CategoryIconsSprite.vue'
import { createKeyboardShield } from './keyboardShield.js'
import { CATEGORIES_EXTRA, CATEGORIES_PRIMARY, MESSAGE_LINKS, UPLOAD_LINKS } from './data.js'

const props = defineProps({
  panel: { type: String, required: true },
  align: { type: String, default: 'right' },
  user: { type: Object, required: true },
  unread: { type: Object, required: true },
  target: { type: String, default: '_self' },
  loading: { type: Boolean, default: false },
  dynamicsTab: { type: String, default: 'video' },
  dynamics: { type: Array, default: () => [] },
  favFolders: { type: Array, default: () => [] },
  activeFavId: { type: [Number, String, null], default: null },
  favItems: { type: Array, default: () => [] },
  watchlater: { type: Array, default: () => [] },
  history: { type: Array, default: () => [] },
  liveList: { type: Array, default: () => [] },
  addedWatchLater: { type: Object, default: () => ({}) },
})

const emit = defineEmits([
  'change-dynamics-tab',
  'select-fav-folder',
  'refresh',
  'add-watchlater',
  'remove-watchlater',
])

const historyFilter = ref('')
const filterShield = createKeyboardShield()

const filteredHistory = computed(() => {
  const q = historyFilter.value.trim().toLowerCase()
  if (!q) return props.history
  return props.history.filter(
    item =>
      (item.title || '').toLowerCase().includes(q) ||
      (item.authorName || '').toLowerCase().includes(q),
  )
})

const favSpaceUrl = computed(() =>
  props.user?.mid
    ? `https://space.bilibili.com/${props.user.mid}/favlist`
    : 'https://space.bilibili.com/',
)

const favPlayAllUrl = computed(() =>
  props.activeFavId
    ? `https://www.bilibili.com/list/ml${props.activeFavId}`
    : favSpaceUrl.value,
)
</script>

<template>
  <!-- 分区导航网格（原版彩色分区图标） -->
  <div v-if="panel === 'categories'" class="bh-panel bh-categories-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <CategoryIconsSprite />
    <div class="bh-cat-grid">
      <a
        v-for="cat in CATEGORIES_PRIMARY"
        :key="cat.name"
        class="bh-cat-item"
        :href="cat.href"
        :target="target"
      >
        <svg class="bh-cat-svg" aria-hidden="true">
          <use :href="'#' + cat.icon" />
        </svg>
        <span>{{ cat.name }}</span>
      </a>
    </div>
    <div class="bh-cat-extra">
      <a
        v-for="extra in CATEGORIES_EXTRA"
        :key="extra.name"
        class="bh-cat-chip"
        :href="extra.href"
        :target="target"
      >
        <svg class="bh-cat-chip-svg" aria-hidden="true">
          <use :href="'#' + extra.icon" />
        </svg>
        <span>{{ extra.name }}</span>
      </a>
    </div>
  </div>

  <!-- 直播：正在直播的关注 UP -->
  <div v-else-if="panel === 'live'" class="bh-panel bh-live-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <div class="bh-panel-head">
      <span class="bh-panel-title">正在直播</span>
      <button type="button" class="bh-icon-btn" title="刷新" aria-label="刷新直播列表" @click="emit('refresh', 'live')">
        <IconSvg name="refresh" :size="15" />
      </button>
    </div>
    <div class="bh-panel-body">
      <div v-if="!user.isLogin" class="bh-state-box">
        <div>登录后查看关注的开播主播</div>
        <a class="bh-login-cta" href="https://passport.bilibili.com/login">立即登录</a>
      </div>
      <div v-else-if="loading && !liveList.length" class="bh-state-box">正在加载开播列表...</div>
      <div v-else-if="!liveList.length" class="bh-state-box">关注的 UP 主暂时都没有开播</div>
      <div v-else class="bh-media-list">
        <a
          v-for="room in liveList"
          :key="room.roomid"
          class="bh-live-item"
          :href="room.url"
          :target="target"
        >
          <div class="bh-live-avatar-wrap">
            <img v-if="room.face" class="bh-live-avatar" :src="room.face" :alt="room.uname" referrerpolicy="no-referrer" />
            <span class="bh-live-tag">LIVE</span>
          </div>
          <div class="bh-live-info">
            <div class="bh-live-name">{{ room.uname }}</div>
            <div class="bh-live-title">{{ room.title || room.area }}</div>
          </div>
        </a>
      </div>
    </div>
    <div class="bh-panel-footer">
      <a class="bh-footer-link" href="https://live.bilibili.com/" :target="target">前往直播首页</a>
    </div>
  </div>

  <!-- 消息 -->
  <div v-else-if="panel === 'messages'" class="bh-panel bh-messages-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <a
      v-for="item in MESSAGE_LINKS"
      :key="item.key"
      class="bh-menu-row"
      :href="item.href"
      :target="target"
    >
      <span>{{ item.label }}</span>
      <span v-if="unread[item.key] > 0" class="bh-row-badge">
        {{ unread[item.key] > 99 ? '99+' : unread[item.key] }}
      </span>
    </a>
  </div>

  <!-- 动态 -->
  <div v-else-if="panel === 'dynamics'" class="bh-panel bh-feed-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <div class="bh-panel-head">
      <div class="bh-panel-tabs">
        <button
          type="button"
          class="bh-panel-tab"
          :class="{ 'is-active': dynamicsTab === 'video' }"
          @click="emit('change-dynamics-tab', 'video')"
        >
          视频动态
        </button>
        <button
          type="button"
          class="bh-panel-tab"
          :class="{ 'is-active': dynamicsTab === 'all' }"
          @click="emit('change-dynamics-tab', 'all')"
        >
          综合
        </button>
        <button
          type="button"
          class="bh-panel-tab"
          :class="{ 'is-active': dynamicsTab === 'article' }"
          @click="emit('change-dynamics-tab', 'article')"
        >
          专栏
        </button>
      </div>
      <button type="button" class="bh-icon-btn" title="刷新" aria-label="刷新动态" @click="emit('refresh', 'dynamics')">
        <IconSvg name="refresh" :size="15" />
      </button>
    </div>

    <div class="bh-panel-body">
      <div v-if="!user.isLogin" class="bh-state-box">
        <div>登录后查看关注 UP 主的最新动态</div>
        <a class="bh-login-cta" href="https://passport.bilibili.com/login">立即登录</a>
      </div>
      <div v-else-if="loading && !dynamics.length" class="bh-state-box">正在加载动态...</div>
      <div v-else-if="!dynamics.length" class="bh-state-box">暂无最新动态</div>
      <div v-else class="bh-media-list">
        <a
          v-for="item in dynamics"
          :key="item.id"
          class="bh-media-card"
          :href="item.url"
          :target="target"
        >
          <div v-if="item.cover" class="bh-thumb-wrap">
            <img class="bh-thumb-img" :src="item.cover" :alt="item.title" loading="lazy" referrerpolicy="no-referrer" />
            <span v-if="item.duration" class="bh-thumb-badge">{{ item.duration }}</span>
          </div>
          <div class="bh-media-info">
            <div class="bh-media-title">{{ item.title }}</div>
            <div class="bh-media-meta">
              <span class="bh-media-author">
                <img v-if="item.authorFace" class="bh-mini-avatar" :src="item.authorFace" alt="" referrerpolicy="no-referrer" />
                <span>{{ item.authorName }}</span>
              </span>
              <span>{{ item.pubTime }}</span>
            </div>
          </div>
          <button
            v-if="item.bvid"
            type="button"
            class="bh-card-action"
            :title="addedWatchLater[item.bvid] ? '已加入稍后再看' : '加入稍后再看'"
            :aria-label="addedWatchLater[item.bvid] ? '已加入稍后再看' : '加入稍后再看'"
            @click.prevent.stop="emit('add-watchlater', item.bvid)"
          >
            <IconSvg :name="addedWatchLater[item.bvid] ? 'check' : 'plus'" :size="13" />
          </button>
        </a>
      </div>
    </div>

    <div class="bh-panel-footer">
      <a class="bh-footer-link" href="https://t.bilibili.com/" :target="target">查看全部动态</a>
    </div>
  </div>

  <!-- 收藏（双栏收藏夹浏览器） -->
  <div v-else-if="panel === 'favorites'" class="bh-panel bh-fav-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <div class="bh-panel-head">
      <span class="bh-panel-title">我的收藏</span>
      <button type="button" class="bh-icon-btn" title="刷新" aria-label="刷新收藏" @click="emit('refresh', 'favorites')">
        <IconSvg name="refresh" :size="15" />
      </button>
    </div>

    <div v-if="!user.isLogin" class="bh-state-box">
      <div>登录后管理与浏览收藏夹</div>
      <a class="bh-login-cta" href="https://passport.bilibili.com/login">立即登录</a>
    </div>
    <div v-else class="bh-fav-layout">
      <div class="bh-fav-folders">
        <button
          v-for="folder in favFolders"
          :key="folder.id"
          type="button"
          class="bh-fav-folder"
          :class="{ 'is-active': folder.id === activeFavId }"
          @click="emit('select-fav-folder', folder.id)"
        >
          <span class="bh-fav-folder-name">{{ folder.title }}</span>
          <span class="bh-fav-folder-count">{{ folder.count }}</span>
        </button>
      </div>
      <div class="bh-fav-items">
        <div v-if="loading && !favItems.length" class="bh-state-box">正在加载收藏内容...</div>
        <div v-else-if="!favItems.length" class="bh-state-box">该收藏夹暂无视频</div>
        <div v-else class="bh-media-list">
          <a
            v-for="item in favItems"
            :key="item.id"
            class="bh-media-card"
            :href="item.url"
            :target="target"
          >
            <div class="bh-thumb-wrap">
              <img v-if="item.cover" class="bh-thumb-img" :src="item.cover" :alt="item.title" loading="lazy" referrerpolicy="no-referrer" />
              <span v-if="item.duration" class="bh-thumb-badge">{{ item.duration }}</span>
            </div>
            <div class="bh-media-info">
              <div class="bh-media-title">{{ item.title }}</div>
              <div class="bh-media-meta">
                <span class="bh-media-author">{{ item.authorName }}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>

    <div v-if="user.isLogin" class="bh-panel-footer">
      <a class="bh-footer-link" :href="favSpaceUrl" :target="target">查看全部</a>
      <a class="bh-footer-link is-primary" :href="favPlayAllUrl" :target="target">播放全部</a>
    </div>
  </div>

  <!-- 稍后再看 -->
  <div v-else-if="panel === 'watchlater'" class="bh-panel bh-feed-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <div class="bh-panel-head">
      <span class="bh-panel-title">稍后再看（{{ watchlater.length }}）</span>
      <button type="button" class="bh-icon-btn" title="刷新" aria-label="刷新稍后再看" @click="emit('refresh', 'watchlater')">
        <IconSvg name="refresh" :size="15" />
      </button>
    </div>

    <div class="bh-panel-body">
      <div v-if="!user.isLogin" class="bh-state-box">
        <div>登录后同步稍后再看列表</div>
        <a class="bh-login-cta" href="https://passport.bilibili.com/login">立即登录</a>
      </div>
      <div v-else-if="loading && !watchlater.length" class="bh-state-box">正在加载稍后再看...</div>
      <div v-else-if="!watchlater.length" class="bh-state-box">稍后再看列表为空</div>
      <div v-else class="bh-media-list">
        <a
          v-for="item in watchlater"
          :key="item.aid"
          class="bh-media-card"
          :href="item.url"
          :target="target"
        >
          <div class="bh-thumb-wrap">
            <img v-if="item.cover" class="bh-thumb-img" :src="item.cover" :alt="item.title" loading="lazy" referrerpolicy="no-referrer" />
            <span v-if="item.duration" class="bh-thumb-badge">{{ item.duration }}</span>
            <div v-if="item.progressPercent > 0" class="bh-thumb-progress">
              <div class="bh-thumb-progress-fill" :style="{ width: item.progressPercent + '%' }"></div>
            </div>
          </div>
          <div class="bh-media-info">
            <div class="bh-media-title">{{ item.title }}</div>
            <div class="bh-media-meta">
              <span class="bh-media-author">{{ item.authorName }}</span>
            </div>
          </div>
          <button
            type="button"
            class="bh-card-action"
            title="从稍后再看移除"
            aria-label="从稍后再看移除"
            @click.prevent.stop="emit('remove-watchlater', item.aid)"
          >
            <IconSvg name="close" :size="13" />
          </button>
        </a>
      </div>
    </div>

    <div v-if="user.isLogin" class="bh-panel-footer">
      <a class="bh-footer-link" href="https://www.bilibili.com/watchlater/#/list" :target="target">管理列表</a>
      <a class="bh-footer-link is-primary" href="https://www.bilibili.com/list/watchlater" :target="target">播放全部</a>
    </div>
  </div>

  <!-- 历史记录 -->
  <div v-else-if="panel === 'history'" class="bh-panel bh-feed-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <div class="bh-panel-head">
      <input
        v-model="historyFilter"
        class="bh-filter-input"
        type="text"
        inputmode="search"
        placeholder="筛选最近观看的视频或 UP 主..."
        aria-label="筛选历史记录"
        @keydown="filterShield.onKeydown"
        @keypress="filterShield.onKeypress"
        @keyup="filterShield.onKeyup"
        @blur="filterShield.onBlur"
      />
      <button type="button" class="bh-icon-btn" title="刷新" aria-label="刷新历史记录" @click="emit('refresh', 'history')">
        <IconSvg name="refresh" :size="15" />
      </button>
    </div>

    <div class="bh-panel-body">
      <div v-if="!user.isLogin" class="bh-state-box">
        <div>登录后同步云端观看历史</div>
        <a class="bh-login-cta" href="https://passport.bilibili.com/login">立即登录</a>
      </div>
      <div v-else-if="loading && !history.length" class="bh-state-box">正在加载历史记录...</div>
      <div v-else-if="!filteredHistory.length" class="bh-state-box">
        {{ historyFilter ? '没有匹配的历史记录' : '暂无观看历史' }}
      </div>
      <div v-else class="bh-media-list">
        <a
          v-for="item in filteredHistory"
          :key="item.id"
          class="bh-media-card"
          :href="item.url"
          :target="target"
        >
          <div class="bh-thumb-wrap">
            <img v-if="item.cover" class="bh-thumb-img" :src="item.cover" :alt="item.title" loading="lazy" referrerpolicy="no-referrer" />
            <span v-if="item.badge || item.duration" class="bh-thumb-badge">{{ item.badge || item.duration }}</span>
            <div v-if="item.progressPercent > 0" class="bh-thumb-progress">
              <div class="bh-thumb-progress-fill" :style="{ width: item.progressPercent + '%' }"></div>
            </div>
          </div>
          <div class="bh-media-info">
            <div class="bh-media-title">{{ item.title }}</div>
            <div class="bh-media-meta">
              <span class="bh-media-author">{{ item.authorName }}</span>
              <span>{{ item.progressText || item.viewTime }}</span>
            </div>
          </div>
        </a>
      </div>
    </div>

    <div class="bh-panel-footer">
      <a class="bh-footer-link" href="https://www.bilibili.com/account/history" :target="target">查看全部历史</a>
    </div>
  </div>

  <!-- 投稿菜单（贴近 B 站原版单行图文样式） -->
  <div v-else-if="panel === 'upload'" class="bh-panel bh-upload-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <div class="bh-upload-row">
      <a
        v-for="item in UPLOAD_LINKS"
        :key="item.id"
        class="bh-upload-tile"
        :href="item.href"
        :target="target"
      >
        <span class="bh-upload-icon">
          <IconSvg :name="item.icon" :size="24" />
        </span>
        <span class="bh-upload-label">{{ item.label }}</span>
      </a>
    </div>
  </div>
</template>
