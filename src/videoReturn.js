const cardLink = '.rec-list :is(.video-page-card-small, .video-page-operator-card-small) a[href]'
const videoId = path => path.match(/^\/video\/(BV[\da-z]+|av\d+)(?:\/|$)/i)?.[1]
const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])

// Material 3 standard cubic-bezier(0.2, 0, 0, 1). Solve x(t) for elapsed time.
function materialStandard(progress) {
  if (progress === 0 || progress === 1) return progress
  let low = 0
  let high = 1
  for (let i = 0; i < 20; i++) {
    const t = (low + high) / 2
    const x = 0.6 * t * (1 - t) ** 2 + t ** 3
    if (x < progress) low = t
    else high = t
  }
  const t = (low + high) / 2
  return t * t * (3 - 2 * t)
}

export function installVideoReturn() {
  let cancel

  function onClick(event) {
    cancel?.()
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const link = event.target.closest?.(cardLink)
    if (!link || link.origin !== location.origin || (link.target && link.target !== '_self')) return
    const from = videoId(location.pathname)
    const to = videoId(link.pathname)
    if (!from || !to || from === to || window.scrollY <= 0) return

    animate(from, to)
  }

  function onEntryChange(event) {
    if (event.navigationType !== 'traverse') return
    cancel?.()
    const entry = window.navigation.currentEntry
    if (!entry || !event.from.url || event.from.index <= entry.index) return
    const from = videoId(new URL(event.from.url).pathname)
    const to = videoId(location.pathname)
    if (from && to && from !== to && window.scrollY > 0) animate(from, to)
  }

  function animate(from, to) {
    const controller = new AbortController()
    const options = { signal: controller.signal, passive: true, capture: true }
    const requested = performance.now()
    let frame
    let start
    let distance
    function stop() {
      cancel = null
      controller.abort()
      cancelAnimationFrame(frame)
    }
    cancel = stop
    for (const type of ['wheel', 'pointerdown', 'touchstart', 'pagehide']) {
      window.addEventListener(type, stop, options)
    }
    window.addEventListener('keydown', e => {
      if (scrollKeys.has(e.key)) stop()
    }, options)

    function step(now) {
      const current = videoId(location.pathname)
      if (start === undefined) {
        // Wait briefly for Bilibili's own same-tab navigation, without intercepting the click.
        if (now - requested > 180) return stop()
        if (current === from) {
          frame = requestAnimationFrame(step)
          return
        }
        if (current !== to || window.scrollY <= 0) return stop()
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          window.scrollTo({ top: 0, behavior: 'instant' })
          return stop()
        }
        distance = window.scrollY
        start = now
      }
      if (current !== to) return stop()
      const p = Math.min(1, (now - start) / 260)
      const top = distance * (1 - materialStandard(p))
      window.scrollTo({ top, behavior: 'instant' })
      if (p === 1) stop()
      else frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
  }

  // A traversal fires popstate after currententrychange, so handle cancellation here too.
  window.navigation?.addEventListener('currententrychange', onEntryChange)
  document.addEventListener('click', onClick, true)
  return () => {
    cancel?.()
    window.navigation?.removeEventListener('currententrychange', onEntryChange)
    document.removeEventListener('click', onClick, true)
  }
}
