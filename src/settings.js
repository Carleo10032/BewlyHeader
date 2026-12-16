import { reactive, ref, toRaw } from 'vue'
import { defaults, normalizeSettings, subscribeSettings } from './storage.js'

export const settings = reactive(normalizeSettings(defaults))
export const ready = ref(false)
export const error = ref('')

function toPlainValue(value) {
  const raw = toRaw(value)
  if (Array.isArray(raw)) return raw.map(item => toRaw(item))
  return raw
}

export function connectSettings() {
  subscribeSettings(
    patch => {
      Object.assign(settings, normalizeSettings({ ...settings, ...patch }))
      ready.value = true
    },
    () => {
      error.value = '无法读取设置，请重新打开扩展。'
      ready.value = true
    },
  )
}

export function setOption(key, value) {
  const previous = toPlainValue(settings[key])
  const next = toPlainValue(value)
  settings[key] = Array.isArray(next) ? [...next] : next
  error.value = ''
  chrome.storage.sync.set({ [key]: Array.isArray(next) ? [...next] : next }, () => {
    if (chrome.runtime.lastError) {
      settings[key] = Array.isArray(previous) ? [...previous] : previous
      error.value = '设置保存失败，请重试。'
    }
  })
}

export function resetItems() {
  const patch = {
    itemOrder: [...defaults.itemOrder],
    hiddenItems: [...defaults.hiddenItems],
  }
  const previous = {
    itemOrder: toPlainValue(settings.itemOrder),
    hiddenItems: toPlainValue(settings.hiddenItems),
  }
  Object.assign(settings, {
    itemOrder: [...patch.itemOrder],
    hiddenItems: [...patch.hiddenItems],
  })
  error.value = ''
  chrome.storage.sync.set(patch, () => {
    if (chrome.runtime.lastError) {
      Object.assign(settings, previous)
      error.value = '恢复默认失败，请重试。'
    }
  })
}
