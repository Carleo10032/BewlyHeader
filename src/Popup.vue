<script setup>
import { settings, ready, error, setOption } from './settings.js'

const options = [
  ['hidePromo', '隐藏顶部推广入口', '移除「热播中」「发布会」等运营位，释放顶栏空间'],
  ['hideRightText', '隐藏右侧图标文字', '大会员、消息、动态、收藏、历史、创作中心仅保留图标'],
  ['hideFixedChannel', '隐藏首页吸顶分区栏', '下滑时只保留主导航，页首的分区入口照常显示'],
  ['smoothHeader', '首页固定顶栏与动画', '顶栏保持在屏幕顶部，滚动时背景淡入淡出'],
  ['preloadComments', '提前加载视频评论', '空闲时加载首屏附近的评论，减少首次下滑停顿'],
  ['hideDownload', '隐藏「下载客户端」', '移除顶栏左侧的下载入口'],
]
const id = key => 'opt-' + key.replace(/[A-Z]/g, c => '-' + c.toLowerCase())
</script>

<template>
  <div class="container">
    <header class="header">
      <div class="brand">
        <img class="brand-icon" src="icons/icon48.png" alt="">
        <h1 class="title">BewlyHeader</h1>
      </div>
      <button id="status-pill" class="status-pill" :disabled="!ready"
        :aria-pressed="settings.enabled" :class="settings.enabled ? 'is-active' : 'is-paused'"
        title="点击暂停或启用 BewlyHeader" @click="setOption('enabled', !settings.enabled)">
        <span class="status-dot"></span>
        <span id="status-text">{{ settings.enabled ? '已启用' : '已暂停' }}</span>
      </button>
    </header>
    <p v-if="error" role="alert">{{ error }}</p>
    <main id="options-list" class="options" :class="{ 'is-disabled': !ready || !settings.enabled }">
      <label v-for="[key, title, desc] in options" :key="key" class="option-card" :for="id(key)">
        <span class="option-info">
          <span class="option-title">{{ title }}</span>
          <span class="option-desc">{{ desc }}</span>
        </span>
        <span class="switch">
          <input :id="id(key)" type="checkbox" :disabled="!ready || !settings.enabled"
            :checked="settings[key]" @change="setOption(key, $event.target.checked)">
          <span class="slider"></span>
        </span>
      </label>
    </main>
  </div>
</template>
