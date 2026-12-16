<script setup>
import { computed, ref } from 'vue'
import { logoutBilibili } from '../api.js'

const props = defineProps({
  user: { type: Object, required: true },
  stat: { type: Object, default: null },
  target: { type: String, default: '_self' },
  align: { type: String, default: 'right' },
})

const loggingOut = ref(false)

const expPercent = computed(() => {
  if (!props.user?.isLogin) return 0
  if (props.user.level >= 6 || !props.user.nextExp) return 100
  return Math.min(100, Math.max(2, Math.round((props.user.currentExp / props.user.nextExp) * 100)))
})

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
  <div class="bh-panel bh-user-panel" :class="align === 'left' ? 'bh-panel-left' : 'bh-panel-right'">
    <template v-if="user.isLogin">
      <div class="bh-user-head">
        <a :href="spaceUrl" :target="target">
          <img v-if="user.face" class="bh-user-avatar-lg" :src="user.face" :alt="user.uname" referrerpolicy="no-referrer" />
        </a>
        <div class="bh-user-name">{{ user.uname }}</div>
        <div class="bh-user-badges">
          <span v-if="user.isVip" class="bh-vip-pill">{{ user.vipLabel || '大会员' }}</span>
          <span class="bh-lv-pill">LV{{ user.level }}</span>
        </div>

        <div class="bh-exp-box">
          <div class="bh-exp-row">
            <span>当前成长 {{ user.currentExp }}</span>
            <span>{{ user.level >= 6 ? '已满级' : `下一级 ${user.nextExp}` }}</span>
          </div>
          <div class="bh-exp-bar">
            <div class="bh-exp-fill" :style="{ width: expPercent + '%' }"></div>
          </div>
        </div>
      </div>

      <div class="bh-coins-row">
        <span>硬币<strong class="bh-coins-val">{{ user.money }}</strong></span>
        <span>B币<strong class="bh-coins-val">{{ user.bcoin }}</strong></span>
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

      <div class="bh-user-links">
        <a class="bh-menu-row" href="https://account.bilibili.com/account/home" :target="target">
          <span>个人中心</span>
          <span>›</span>
        </a>
        <a class="bh-menu-row" href="https://member.bilibili.com/platform/upload-manager/article" :target="target">
          <span>投稿管理</span>
          <span>›</span>
        </a>
        <a class="bh-menu-row" href="https://account.bilibili.com/big" :target="target">
          <span>大会员中心</span>
          <span>›</span>
        </a>
        <button type="button" class="bh-menu-row is-danger" :disabled="loggingOut" @click="onLogout">
          <span>{{ loggingOut ? '正在退出...' : '退出登录' }}</span>
          <span>⎋</span>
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
