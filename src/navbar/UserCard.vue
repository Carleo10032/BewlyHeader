<script setup>
import { computed, ref } from 'vue'
import IconSvg from './IconSvg.vue'
import { LEFT_NAV_CONFIG, RIGHT_NAV_CONFIG } from './data.js'
import { logoutBilibili } from '../api.js'

const props = defineProps({
  user: { type: Object, required: true },
  stat: { type: Object, default: null },
  target: { type: String, default: '_self' },
  theme: { type: String, default: 'auto' },
  dark: Boolean,
})

const loggingOut = ref(false)

const section = ref('')
const services = ['game', 'mall', 'manga', 'download'].map(id => LEFT_NAV_CONFIG[id])
const themes = { auto: '自动', light: '浅色', dark: '深色' }
function setTheme(theme) {
  chrome.storage.sync.set({ theme })
  section.value = ''
}

// 用像素轮廓绘制 LV 数字，不依赖系统字体或网页的 SVG 精灵。
const digits = [
  'M0 0H7V9H0ZM2 2V7H5V2Z', 'M1 0H5V7H7V9H0V7H3V2H1Z',
  'M0 0H7V5H2V7H7V9H0V3H5V2H0Z', 'M0 0H7V9H0V7H5V5H2V3H5V2H0Z',
  'M0 0H2V4H5V0H7V9H5V6H0Z', 'M0 0H7V2H2V3H7V9H0V7H5V5H0Z',
  'M0 0H7V2H2V3H7V9H0ZM2 5V7H5V5Z',
]
const colors = ['#c0c4cc', '#c0c4cc', '#95ddb2', '#92d1e5', '#ffb37c', '#ff6c00', '#ff0000']
const lightning = computed(() => props.user.isSenior && props.user.level === 6)
const expPercent = computed(() => Math.min(100, Math.max(0,
  Math.round(props.user.currentExp / props.user.nextExp * 100))))

const spaceUrl = computed(() =>
  props.user?.mid ? `https://space.bilibili.com/${props.user.mid}` : 'https://space.bilibili.com/',
)

function formatCount(value) {
  const num = Number(value ?? 0)
  if (!Number.isFinite(num)) return '-'
  if (num >= 10000) return (num / 10000).toFixed(1).replace(/\.0$/, '') + '万'
  return String(num)
}

async function onLogout() {
  if (loggingOut.value) return
  loggingOut.value = true
  try {
    const ok = await logoutBilibili()
    if (ok) location.reload()
  } finally {
    loggingOut.value = false
  }
}
</script>

<template>
  <div class="bh-panel bh-user-panel">
    <template v-if="user.isLogin">
      <div class="bh-user-head">
        <a v-if="user.face" class="bh-user-avatar-link" :href="spaceUrl" :target="target" :aria-label="user.uname">
          <img class="bh-user-avatar" :src="user.face" :alt="user.uname" referrerpolicy="no-referrer" />
        </a>
        <a class="bh-user-name" :href="spaceUrl" :target="target">{{ user.uname }}</a>
        <div class="bh-user-badges">
          <span v-if="user.isVip" class="bh-vip-pill">{{ user.vipLabel || '大会员' }}</span>
          <span v-if="user.isSenior" class="bh-senior">硬核会员</span>
          <svg class="bh-level" role="img" :aria-label="'LV' + user.level" :width="lightning ? 34 : 26" height="13"
            :viewBox="lightning ? '0 0 34 13' : '0 0 26 13'">
            <rect :width="lightning ? 34 : 26" height="13" rx="1" :fill="colors[user.level]" />
            <g fill="white" transform="translate(2 2)">
              <path d="M0 0H2V7H6V9H0ZM7 0H9V5L10.5 6.5 12 5V0H14V6L11 9H10L7 6Z" />
              <path transform="translate(15 0)" fill-rule="evenodd" :d="digits[user.level]" />
              <path v-if="lightning" d="M28 0L24 5H27L26 9L31 3.5H28Z" />
            </g>
          </svg>
        </div>

        <div v-if="user.level < 6 && user.nextExp > 0" class="bh-exp-box">
          <div class="bh-exp-row">
            <span>当前成长 {{ user.currentExp }}</span>
            <span>下一级 {{ user.nextExp }}</span>
          </div>
          <div class="bh-exp-bar">
            <div class="bh-exp-fill" :style="{ width: expPercent + '%' }"></div>
          </div>
        </div>
      </div>

      <div class="bh-coins-row">
        <span>硬币: <strong class="bh-coins-val">{{ user.money }}</strong></span>
        <span>B币: <strong class="bh-coins-val">{{ user.bcoin }}</strong></span>
      </div>

      <div class="bh-stats-grid">
        <a class="bh-stat-item" :href="`${spaceUrl}/fans/follow`" :target="target">
          <span class="bh-stat-num">{{ stat ? formatCount(stat.following) : '-' }}</span>
          <span class="bh-stat-label">关注</span>
        </a>
        <a class="bh-stat-item" :href="`${spaceUrl}/fans/fans`" :target="target">
          <span class="bh-stat-num">{{ stat ? formatCount(stat.follower) : '-' }}</span>
          <span class="bh-stat-label">粉丝</span>
        </a>
        <a class="bh-stat-item" :href="`${spaceUrl}/dynamic`" :target="target">
          <span class="bh-stat-num">{{ stat ? formatCount(stat.dynamicCount) : '-' }}</span>
          <span class="bh-stat-label">动态</span>
        </a>
      </div>

      <a class="bh-user-vip" :href="RIGHT_NAV_CONFIG.vip.href" :target="target">
        <IconSvg name="vip" :size="20" />大会员中心<IconSvg name="chevron" :size="15" />
      </a>
      <div class="bh-user-links">
        <a class="bh-menu-row" href="https://account.bilibili.com/account/home" :target="target">
          <IconSvg name="profile" :size="18" />个人中心<IconSvg name="chevron" :size="16" />
        </a>
        <a class="bh-menu-row" href="https://member.bilibili.com/platform/upload-manager/article" :target="target">
          <IconSvg name="upload-manage" :size="18" />投稿管理<IconSvg name="chevron" :size="16" />
        </a>
        <button type="button" class="bh-menu-row" :aria-expanded="section === 'services'"
          @click="section = section === 'services' ? '' : 'services'">
          <IconSvg name="services" :size="18" />推荐服务<IconSvg name="chevron" :size="16" />
        </button>
        <div class="bh-user-drawer" :inert="section === 'services' ? null : true">
          <div class="bh-user-options">
            <a v-for="item in services" :key="item.href" :href="item.href" :target="target">{{ item.label }}</a>
          </div>
        </div>
        <div class="bh-user-divider"></div>
        <button type="button" class="bh-menu-row" :aria-expanded="section === 'theme'" title="设置 BewlyHeader 顶栏主题"
          @click="section = section === 'theme' ? '' : 'theme'">
          <IconSvg name="moon" :size="18" />主题: {{ dark ? '深色' : '浅色' }}<IconSvg name="chevron" :size="16" />
        </button>
        <div class="bh-user-drawer" :inert="section === 'theme' ? null : true">
          <div class="bh-user-options">
            <button v-for="(label, key) in themes" :key="key" type="button" :aria-pressed="theme === key"
              @click="setTheme(key)">{{ label }}</button>
          </div>
        </div>
        <div class="bh-user-divider"></div>
        <button type="button" class="bh-menu-row is-danger" :disabled="loggingOut" @click="onLogout">
          <IconSvg name="logout" :size="18" />{{ loggingOut ? '正在退出...' : '退出登录' }}
        </button>
      </div>
    </template>

    <div v-else class="bh-state-box">
      <div style="font-weight: 600; color: var(--bh-text-1); font-size: 14px;">登录后解锁完整体验</div>
      <div>同步关注动态、收藏夹、稍后再看与历史进度</div>
      <a class="bh-login-cta" href="https://passport.bilibili.com/login">立即登录</a>
    </div>
  </div>
</template>
