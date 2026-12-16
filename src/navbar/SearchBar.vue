<script setup>
import { leavePanel } from './panelMotion.js'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import IconSvg from './IconSvg.vue'
import { clampPanelToViewport } from './viewport.js'
import { createKeyboardShield } from './keyboardShield.js'
import {
  clearSearchHistory,
  fetchHotSearch,
  fetchSearchDefault,
  fetchSearchSuggest,
  getSearchHistory,
  HISTORY_STORAGE_KEY,
  removeSearchHistoryItem,
  saveSearchHistory,
} from '../api.js'

const props = defineProps({
  openInNewTab: { type: Boolean, default: false },
  isVideoPage: { type: Boolean, default: false },
})

const rootRef = ref(null)
const inputRef = ref(null)
const panelRef = ref(null)
const query = ref('')
const rawQuery = ref('')
const focused = ref(false)
const composing = ref(false)
const placeholder = ref('搜索视频、番剧或 UP 主')
const defaultKeyword = ref('')
const defaultUrl = ref('')
const history = ref([])
const hotList = ref([])
const suggestions = ref([])
const activeIndex = ref(-1)
const loadingHot = ref(false)

const shield = createKeyboardShield()
let suggestTimer = null
let suggestSeq = 0
let loadedOnce = false

function normalizeDirectUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return ''
  let normalized = rawUrl.trim()
  if (normalized.startsWith('//')) normalized = 'https:' + normalized
  try {
    const parsed = new URL(normalized)
    if (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      (parsed.hostname === 'bilibili.com' || parsed.hostname.endsWith('.bilibili.com'))
    ) {
      return parsed.href
    }
  } catch {
    return ''
  }
  return ''
}

function readInitialKeyword() {
  if (location.hostname === 'search.bilibili.com') {
    const params = new URLSearchParams(location.search)
    const kw = params.get('keyword')
    if (kw) {
      query.value = kw
      rawQuery.value = kw
    }
  }
}

let historyChanged = false

function onHistoryChanged(changes, area) {
  if (area !== 'local' || !changes[HISTORY_STORAGE_KEY]) return
  historyChanged = true
  const next = changes[HISTORY_STORAGE_KEY].newValue
  history.value = Array.isArray(next) ? next : []
}

async function ensureSearchData() {
  if (loadedOnce) return
  loadedOnce = true
  loadingHot.value = true
  // 先订阅再读取，避免首次读取的旧快照覆盖其他标签页刚清空的记录。
  chrome.storage.onChanged.addListener(onHistoryChanged)
  getSearchHistory().then(list => {
    if (!historyChanged) history.value = list
  }).catch(() => {})
  const [hot, def] = await Promise.allSettled([
    fetchHotSearch(),
    fetchSearchDefault(),
  ])
  if (hot.status === 'fulfilled') hotList.value = hot.value
  if (def.status === 'fulfilled' && def.value) {
    placeholder.value = def.value.showName || placeholder.value
    defaultKeyword.value = def.value.keyword || ''
    defaultUrl.value = normalizeDirectUrl(def.value.url)
  }
  loadingHot.value = false
}

function clampDropdown() {
  nextTick(() => {
    if (panelRef.value) clampPanelToViewport(panelRef.value)
  })
}

function showPanel() {
  if (!focused.value) {
    focused.value = true
    document.addEventListener('pointerdown', onDocPointerDown, true)
    clampDropdown()
  }
  ensureSearchData()
}

function openFocus() {
  // 提交到新标签页后输入框可能仍有焦点。focus 和 click 只处理一次。
  if (focused.value) return
  showPanel()
  updateSuggestions(0)
}

function resetSuggestions() {
  clearTimeout(suggestTimer)
  suggestSeq += 1
  suggestions.value = []
  activeIndex.value = -1
}

function closePanel() {
  if (focused.value) {
    focused.value = false
    document.removeEventListener('pointerdown', onDocPointerDown, true)
  }
  resetSuggestions()
}

function onInput(event) {
  if (event.isComposing) return
  if (!focused.value) showPanel()
  updateSuggestions(180)
}

function updateSuggestions(delay) {
  resetSuggestions()
  rawQuery.value = query.value
  const term = rawQuery.value.trim()
  if (!term) {
    clampDropdown()
    return
  }
  const seq = suggestSeq
  suggestTimer = setTimeout(async () => {
    try {
      const list = await fetchSearchSuggest(term)
      if (suggestSeq === seq && rawQuery.value.trim() === term) {
        suggestions.value = list
        if (list.length) clampDropdown()
      }
    } catch {
      if (suggestSeq === seq) suggestions.value = []
    }
  }, delay)
}

function splitHighlight(text, term) {
  const clean = (term || '').trim()
  if (!clean) return [{ text, match: false }]
  const lower = text.toLowerCase()
  const target = clean.toLowerCase()
  const idx = lower.indexOf(target)
  if (idx < 0) return [{ text, match: false }]
  return [
    ...(idx > 0 ? [{ text: text.slice(0, idx), match: false }] : []),
    { text: text.slice(idx, idx + clean.length), match: true },
    ...(idx + clean.length < text.length ? [{ text: text.slice(idx + clean.length), match: false }] : []),
  ]
}

function navigateTo(url) {
  const openBlank = props.isVideoPage || props.openInNewTab
  if (openBlank) {
    window.open(url, '_blank', 'noopener')
  } else {
    location.href = url
  }
}

async function submitSearch(explicitKeyword) {
  const typed = (explicitKeyword ?? query.value).trim()
  if (!typed) {
    if (defaultUrl.value) {
      closePanel()
      navigateTo(defaultUrl.value)
      return
    }
    const fallbackTerm = defaultKeyword.value.trim()
    if (!fallbackTerm) return
    query.value = fallbackTerm
    rawQuery.value = fallbackTerm
    await saveSearchHistory(fallbackTerm)
    closePanel()
    navigateTo(`https://search.bilibili.com/all?keyword=${encodeURIComponent(fallbackTerm)}`)
    return
  }

  query.value = typed
  rawQuery.value = typed
  await saveSearchHistory(typed)
  closePanel()
  navigateTo(`https://search.bilibili.com/all?keyword=${encodeURIComponent(typed)}`)
}

function clearInput() {
  query.value = ''
  rawQuery.value = ''
  resetSuggestions()
  inputRef.value?.focus()
  openFocus()
  clampDropdown()
}

async function deleteHistory(item) {
  await removeSearchHistoryItem(item)
}

async function clearAllHistory() {
  await clearSearchHistory()
}

function isImeComposing(event) {
  return composing.value || event.isComposing || event.keyCode === 229
}

function onInputKeydown(event) {
  shield.onKeydown(event)
  if (isImeComposing(event)) return

  if (event.key === 'Escape') {
    event.preventDefault()
    closePanel()
    inputRef.value?.blur()
    return
  }

  if (event.key === 'Enter') {
    event.preventDefault()
    if (event.repeat) return
    if (activeIndex.value >= 0 && suggestions.value[activeIndex.value]) {
      submitSearch(suggestions.value[activeIndex.value].value)
    } else {
      submitSearch()
    }
    return
  }

  if (!suggestions.value.length) return

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    const next = activeIndex.value < 0 ? 0 : Math.min(suggestions.value.length - 1, activeIndex.value + 1)
    activeIndex.value = next
    query.value = suggestions.value[next].value
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (activeIndex.value <= 0) {
      activeIndex.value = -1
      query.value = rawQuery.value
    } else {
      const next = activeIndex.value - 1
      activeIndex.value = next
      query.value = suggestions.value[next].value
    }
  }
}

function onFocusOut(event) {
  shield.onBlur()
  const nextTarget = event.relatedTarget
  if (!nextTarget || !rootRef.value?.contains(nextTarget)) {
    closePanel()
  }
}

function onDocPointerDown(event) {
  if (!focused.value) return
  const path = event.composedPath?.() || []
  if (rootRef.value && !path.includes(rootRef.value)) {
    closePanel()
  }
}

const hasQuery = computed(() => rawQuery.value.trim().length > 0)
const showSuggestions = computed(() => hasQuery.value && suggestions.value.length > 0)
// 原版行为：输入关键词但无联想结果时收起面板，不回显历史与热搜
const showDropdown = computed(() => focused.value && (!hasQuery.value || suggestions.value.length > 0))

onMounted(() => {
  readInitialKeyword()
  const loadDef = () => {
    fetchSearchDefault()
      .then(def => {
        if (def?.showName) placeholder.value = def.showName
        if (def?.keyword) defaultKeyword.value = def.keyword
        if (def?.url) defaultUrl.value = normalizeDirectUrl(def.url)
      })
      .catch(() => {})
  }
  if (typeof requestIdleCallback === 'function') requestIdleCallback(loadDef)
  else setTimeout(loadDef, 300)
})

onBeforeUnmount(() => {
  if (loadedOnce && chrome.runtime?.id) chrome.storage.onChanged.removeListener(onHistoryChanged)
  resetSuggestions()
  shield.onBlur()
  document.removeEventListener('pointerdown', onDocPointerDown, true)
})
</script>

<template>
  <div ref="rootRef" class="bh-search-wrap" @focusout="onFocusOut">
    <form class="bh-search-box" :class="{ 'is-focused': focused }" role="search" @submit.prevent="submitSearch()">
      <input
        ref="inputRef"
        v-model="query"
        class="bh-search-input"
        type="text"
        inputmode="search"
        enterkeyhint="search"
        accesskey="s"
        maxlength="100"
        autocomplete="off"
        :placeholder="placeholder"
        aria-label="搜索 B 站内容"
        @focus="openFocus"
        @click="openFocus"
        @input="onInput"
        @compositionstart="composing = true"
        @compositionend="composing = false"
        @keydown="onInputKeydown"
        @keypress="shield.onKeypress"
        @keyup="shield.onKeyup"
      />
      <button
        v-if="query"
        type="button"
        class="bh-search-clear"
        aria-label="清空搜索词"
        @mousedown.prevent
        @click="clearInput"
      >
        <IconSvg name="close" :size="14" />
      </button>
      <button type="submit" class="bh-search-btn" aria-label="搜索">
        <IconSvg name="search" :size="16" />
      </button>
    </form>

    <Transition :css="false" @leave="leavePanel">
      <div v-if="showDropdown" ref="panelRef" class="bh-search-panel">
        <div v-if="showSuggestions" class="bh-suggest-list">
          <button
            v-for="(item, idx) in suggestions"
            :key="item.value"
            type="button"
            class="bh-suggest-item"
            :class="{ 'is-active': idx === activeIndex }"
            @mousedown.prevent
            @click="submitSearch(item.value)"
          >
            <IconSvg name="search" :size="14" />
            <span>
              <template v-for="(part, pIdx) in splitHighlight(item.value, rawQuery)" :key="pIdx">
                <span :class="{ 'bh-suggest-hl': part.match }">{{ part.text }}</span>
              </template>
            </span>
          </button>
        </div>

        <template v-else>
          <div v-if="history.length" class="bh-search-section">
            <div class="bh-section-head">
              <span class="bh-section-title">搜索历史</span>
              <button type="button" class="bh-text-btn" @mousedown.prevent @click="clearAllHistory">清空</button>
            </div>
            <div class="bh-history-tags">
              <span v-for="item in history" :key="item" class="bh-history-tag">
                <button
                  type="button"
                  class="bh-history-btn"
                  @mousedown.prevent
                  @click="submitSearch(item)"
                >
                  <span class="bh-history-label">{{ item }}</span>
                </button>
                <button
                  type="button"
                  class="bh-history-del"
                  :aria-label="`删除搜索历史 ${item}`"
                  @mousedown.prevent
                  @click="deleteHistory(item)"
                >
                  ×
                </button>
              </span>
            </div>
          </div>

          <div class="bh-search-section">
            <div class="bh-section-head">
              <span class="bh-section-title">bilibili 热搜</span>
            </div>
            <div v-if="loadingHot && !hotList.length" class="bh-state-box">正在加载热搜...</div>
            <div v-else-if="hotList.length" class="bh-trending-grid">
              <button
                v-for="item in hotList"
                :key="item.keyword + item.rank"
                type="button"
                class="bh-trending-item"
                @mousedown.prevent
                @click="submitSearch(item.keyword)"
              >
                <span class="bh-rank" :class="{ 'is-top': item.rank <= 3 }">{{ item.rank }}</span>
                <span class="bh-trending-text">{{ item.showName }}</span>
              </button>
            </div>
            <div v-else class="bh-state-box">暂无热搜数据</div>
          </div>
        </template>
      </div>
    </Transition>
  </div>
</template>
