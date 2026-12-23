<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'

const props = defineProps({
  src: { type: String, default: '' },
  variant: { type: String, default: 'thumb' },
  imgClass: { type: String, default: '' },
  lazy: { type: Boolean, default: true },
})

const imgRef = ref(null)
const status = ref(props.src ? 'loading' : 'error')

function syncCachedImage() {
  if (!props.src) {
    status.value = 'error'
    return
  }
  const el = imgRef.value
  if (el?.complete && el.naturalWidth > 0) {
    status.value = 'loaded'
  }
}

watch(
  () => props.src,
  nextSrc => {
    status.value = nextSrc ? 'loading' : 'error'
    if (nextSrc) nextTick(syncCachedImage)
  },
)

onMounted(syncCachedImage)
</script>

<template>
  <span class="bh-media-img-box" :class="[`is-${variant}`, `is-${status}`]">
    <img
      v-if="src && status !== 'error'"
      ref="imgRef"
      class="bh-media-img-el"
      :class="[imgClass, { 'is-loaded': status === 'loaded' }]"
      :src="src"
      alt=""
      :loading="lazy ? 'lazy' : undefined"
      referrerpolicy="no-referrer"
      @load="status = 'loaded'"
      @error="status = 'error'"
    />

    <span v-if="status !== 'loaded'" class="bh-img-placeholder" aria-hidden="true">
      <svg
        v-if="variant === 'thumb'"
        class="bh-ph-tv-svg"
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M8 4.5 10.5 7M16 4.5 13.5 7" />
        <rect x="4" y="7" width="16" height="12" rx="3" />
        <path
          v-if="status === 'error'"
          d="M9 12.2l1.6 1.6M10.6 12.2L9 13.8M13.4 12.2l1.6 1.6M15 12.2l-1.6 1.6"
        />
        <path v-else d="M9.5 12v1.8M14.5 12v1.8" />
      </svg>

      <svg v-else class="bh-ph-avatar-svg" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="8.5" r="4" />
        <path d="M4.5 20c0-3.8 3.4-6.5 7.5-6.5s7.5 2.7 7.5 6.5" />
      </svg>
    </span>
  </span>
</template>
