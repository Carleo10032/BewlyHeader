<script setup>
import { computed, ref } from 'vue'
import { NAV_ITEMS, SITES } from './storage.js'
import { error, ready, resetItems, setOption, settings } from './settings.js'

const version = chrome.runtime.getManifest().version
const activeTab = ref('appearance')
const dragState = ref({ index: -1, overIndex: -1 })

const itemMap = Object.fromEntries(NAV_ITEMS.map(item => [item.id, item]))

const orderedItems = computed(() =>
  (settings.itemOrder || []).map(id => itemMap[id]).filter(Boolean),
)

const themeOptions = [
  ['auto', '自动'],
  ['light', '浅色'],
  ['dark', '深色'],
]
const heightOptions = [
  [50, '50px'],
  [54, '54px'],
  [60, '60px'],
  [64, '64px'],
]
const paddingOptions = [
  [0, '0%'],
  [4, '4%'],
  [8, '8%'],
  [10, '10%'],
]
const searchWidthOptions = [
  [15, '15%'],
  [22, '22%'],
  [28, '28%'],
  [34, '34%'],
]

const appearanceToggles = [
  ['transparentOnBanner', 'Banner 页透明过渡', '首页与空间页顶部透明叠加，下滑后由纯 CSS 平滑过渡'],
  ['globalFixed', '全局固定顶栏', '页面滚动时始终吸附在窗口顶部'],
  ['shadow', '实底顶栏投影', '非透明状态下在顶栏下方显示柔和投影'],
  ['hideRightText', '隐藏右侧图标文字', '消息、动态、收藏、历史、投稿仅保留紧凑图标'],
  ['hideFixedChannel', '隐藏首页吸顶分区栏', '下滑时隐藏首页额外吸顶分区条，页首入口照常保留'],
  ['personalizedSearch', '个性化搜索推荐', '使用 B 站登录状态获取默认搜索词、热搜和输入联想。关闭后匿名请求'],
  ['openInNewTab', '新标签页打开链接', '点击顶栏入口与二级菜单项时在新标签页打开'],
]

function isItemVisible(id) {
  return !(settings.hiddenItems || []).includes(id)
}

function toggleItem(id, visible) {
  const current = new Set(settings.hiddenItems || [])
  if (visible) current.delete(id)
  else current.add(id)
  setOption('hiddenItems', [...current])
}

function isSiteChecked(id) {
  return (settings.enabledSites || []).includes(id)
}

function toggleSite(id, checked) {
  const current = new Set(settings.enabledSites || [])
  if (checked) current.add(id)
  else current.delete(id)
  setOption('enabledSites', [...current])
}

function moveItem(fromIndex, toIndex) {
  const list = [...(settings.itemOrder || [])]
  if (fromIndex < 0 || toIndex < 0 || fromIndex >= list.length || toIndex >= list.length || fromIndex === toIndex) {
    return
  }
  const [moved] = list.splice(fromIndex, 1)
  list.splice(toIndex, 0, moved)
  setOption('itemOrder', list)
}

function onDragStart(index, event) {
  if (event.target?.closest?.('button, input, label')) {
    event.preventDefault()
    return
  }
  dragState.value = { index, overIndex: index }
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(index))
  }
}

function onDragOver(index, event) {
  if (dragState.value.index < 0) return
  event.preventDefault()
  dragState.value.overIndex = index
}

function onDrop(index, event) {
  event.preventDefault()
  if (dragState.value.index >= 0) {
    moveItem(dragState.value.index, index)
  }
  dragState.value = { index: -1, overIndex: -1 }
}

function onDragEnd() {
  dragState.value = { index: -1, overIndex: -1 }
}
</script>

<template>
  <div class="container">
    <header class="header">
      <div class="brand">
        <img class="brand-icon" src="icons/icon48.png" alt="" />
        <div>
          <div class="title-row">
            <h1 class="title">BewlyHeader</h1>
            <span class="version-badge">v{{ version }}</span>
          </div>
        </div>
      </div>
      <button
        id="status-pill"
        class="status-pill"
        :disabled="!ready"
        :aria-pressed="settings.enabled"
        :class="settings.enabled ? 'is-active' : 'is-paused'"
        title="点击暂停或启用 BewlyHeader"
        @click="setOption('enabled', !settings.enabled)"
      >
        <span class="status-dot"></span>
        <span id="status-text">{{ settings.enabled ? '已启用' : '已暂停' }}</span>
      </button>
    </header>

    <p v-if="error" class="error-banner" role="alert">{{ error }}</p>

    <nav class="tabs" role="tablist" aria-label="设置分类">
      <button
        type="button"
        role="tab"
        class="tab-btn"
        :class="{ 'is-active': activeTab === 'appearance' }"
        :aria-selected="activeTab === 'appearance'"
        @click="activeTab = 'appearance'"
      >
        外观与行为
      </button>
      <button
        type="button"
        role="tab"
        class="tab-btn"
        :class="{ 'is-active': activeTab === 'items' }"
        :aria-selected="activeTab === 'items'"
        @click="activeTab = 'items'"
      >
        顶栏项管理
      </button>
      <button
        type="button"
        role="tab"
        class="tab-btn"
        :class="{ 'is-active': activeTab === 'sites' }"
        :aria-selected="activeTab === 'sites'"
        @click="activeTab = 'sites'"
      >
        站点范围
      </button>
    </nav>

    <main id="options-list" class="panel-scroll" :class="{ 'is-disabled': !ready || !settings.enabled }">
      <!-- Tab 1: 外观与行为 -->
      <section v-if="activeTab === 'appearance'" class="options">
        <div class="segment-card">
          <div class="segment-label">主题模式</div>
          <div class="segment-group">
            <button
              v-for="[value, label] in themeOptions"
              :key="value"
              type="button"
              class="segment-btn"
              :class="{ 'is-active': settings.theme === value }"
              @click="setOption('theme', value)"
            >
              {{ label }}
            </button>
          </div>
        </div>

        <div class="segment-card">
          <div class="segment-label">顶栏高度</div>
          <div class="segment-group">
            <button
              v-for="[value, label] in heightOptions"
              :key="value"
              type="button"
              class="segment-btn"
              :class="{ 'is-active': settings.height === value }"
              @click="setOption('height', value)"
            >
              {{ label }}
            </button>
          </div>
        </div>

        <div class="segment-row">
          <div class="segment-card">
            <div class="segment-label">边缘间距</div>
            <div class="segment-group">
              <button
                v-for="[value, label] in paddingOptions"
                :key="value"
                type="button"
                class="segment-btn"
                :class="{ 'is-active': settings.paddingPercent === value }"
                @click="setOption('paddingPercent', value)"
              >
                {{ label }}
              </button>
            </div>
          </div>

          <div class="segment-card">
            <div class="segment-label">搜索栏宽度</div>
            <div class="segment-group">
              <button
                v-for="[value, label] in searchWidthOptions"
                :key="value"
                type="button"
                class="segment-btn"
                :class="{ 'is-active': settings.searchBarWidth === value }"
                @click="setOption('searchBarWidth', value)"
              >
                {{ label }}
              </button>
            </div>
          </div>
        </div>

        <label v-for="[key, title, desc] in appearanceToggles" :key="key" class="option-card">
          <span class="option-info">
            <span class="option-title">{{ title }}</span>
            <span class="option-desc">{{ desc }}</span>
          </span>
          <span class="switch">
            <input
              type="checkbox"
              :disabled="!ready || !settings.enabled"
              :checked="settings[key]"
              @change="setOption(key, $event.target.checked)"
            />
            <span class="slider"></span>
          </span>
        </label>
      </section>

      <!-- Tab 2: 顶栏项管理（统一顺序 + 弹性空白 1/2/3） -->
      <section v-else-if="activeTab === 'items'" class="options">
        <div class="section-bar">
          <span class="section-hint">自由拖拽排序</span>
          <button type="button" class="reset-btn" @click="resetItems">恢复默认</button>
        </div>

        <div class="sortable-list">
          <div
            v-for="(item, index) in orderedItems"
            :key="item.id"
            class="sort-card"
            :class="{
              'is-blank': item.kind === 'blank',
              'is-dragging': dragState.index === index,
              'is-over': dragState.overIndex === index && dragState.index !== index,
            }"
            draggable="true"
            @dragstart="onDragStart(index, $event)"
            @dragover="onDragOver(index, $event)"
            @drop="onDrop(index, $event)"
            @dragend="onDragEnd"
          >
            <span class="drag-handle" title="拖拽排序" aria-hidden="true">⋮⋮</span>
            <span class="sort-info">
              <span class="option-title">
                {{ item.label }}
                <span v-if="item.kind === 'blank'" class="kind-tag">占位</span>
              </span>
              <span class="option-desc">{{ item.desc }}</span>
            </span>
            <span class="sort-actions">
              <button
                type="button"
                class="move-btn"
                :disabled="index === 0"
                :aria-label="`上移 ${item.label}`"
                @click="moveItem(index, index - 1)"
              >
                ↑
              </button>
              <button
                type="button"
                class="move-btn"
                :disabled="index === orderedItems.length - 1"
                :aria-label="`下移 ${item.label}`"
                @click="moveItem(index, index + 1)"
              >
                ↓
              </button>
              <label class="switch switch-sm">
                <input
                  type="checkbox"
                  :checked="isItemVisible(item.id)"
                  :aria-label="`显示 ${item.label}`"
                  @change="toggleItem(item.id, $event.target.checked)"
                />
                <span class="slider"></span>
              </label>
            </span>
          </div>
        </div>
      </section>

      <!-- Tab 3: 站点范围 -->
      <section v-else class="options">
        <div class="info-note">
          直播站（live.bilibili.com）、创作中心、登录页、活动页与嵌入 iframe 已自动排除，不干扰原页面。
        </div>
        <label v-for="site in SITES" :key="site.id" class="option-card">
          <span class="option-info">
            <span class="option-title">{{ site.label }}</span>
            <span class="option-desc">{{ site.desc }}</span>
          </span>
          <span class="switch">
            <input
              type="checkbox"
              :disabled="!ready || !settings.enabled"
              :checked="isSiteChecked(site.id)"
              @change="toggleSite(site.id, $event.target.checked)"
            />
            <span class="slider"></span>
          </span>
        </label>
      </section>
    </main>
  </div>
</template>
