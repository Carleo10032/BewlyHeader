const ENTER_DURATION_MS = 240
const enterTimes = new WeakMap()

export function markPanelEnter(el) {
  if (el) enterTimes.set(el, performance.now())
}

// Keep the outgoing DOM only for the animation. It must not intercept a
// pointer moving to the next menu, or remain in keyboard navigation.
export function leavePanel(el, done) {
  if (!el.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    done()
    return
  }
  const enteredAt = enterTimes.get(el)
  const fullyEntered = enteredAt !== undefined && performance.now() - enteredAt >= ENTER_DURATION_MS
  let start = { opacity: '1', transform: 'translateY(0)' }
  if (!fullyEntered) {
    // Capture mid-entry state before mutating el so exit never flashes to full opacity.
    const style = window.getComputedStyle?.(el)
    start = {
      opacity: style?.opacity || '1',
      transform: style?.transform && style.transform !== 'none' ? style.transform : 'translateY(0)',
    }
  }
  el.inert = true
  el.style.pointerEvents = 'none'
  el.style.animation = 'none'
  const end = { opacity: 0, transform: 'translateY(-5px)' }
  const animation = el.animate([start, end], {
    duration: 220,
    easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
    fill: 'forwards',
  })
  animation.finished.then(done, done)
}
