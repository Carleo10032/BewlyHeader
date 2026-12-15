import { reactive, ref } from 'vue'

import { defaults, subscribeSettings } from './storage.js'

export const settings = reactive({ ...defaults })
export const ready = ref(false)
export const error = ref('')

export function connectSettings() {
  subscribeSettings(patch => {
    Object.assign(settings, patch)
    ready.value = true
  }, () => {
    error.value = '无法读取设置，请重新打开扩展。'
  })
}

export function setOption(key, value) {
  const previous = settings[key]
  settings[key] = value
  error.value = ''
  chrome.storage.sync.set({ [key]: value }, () => {
    if (chrome.runtime.lastError) {
      if (settings[key] === value) settings[key] = previous
      error.value = '设置保存失败，请重试。'
    }
  })
}
