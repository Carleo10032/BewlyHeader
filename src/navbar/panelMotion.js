// Keep the outgoing DOM only for the animation. It must not intercept a
// pointer moving to the next menu, or remain in keyboard navigation.
export function leavePanel(el, done) {
  if (!el.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    done()
    return
  }
  el.inert = true
  el.style.pointerEvents = 'none'
  // Capture current state and drop the CSS animation so exit runs as a single compositor animation.
  const style = window.getComputedStyle?.(el)
  const start = {
    opacity: style?.opacity || '1',
    transform: style?.transform && style.transform !== 'none' ? style.transform : 'translateY(0)',
  }
  el.style.animation = 'none'
  const end = { opacity: 0, transform: 'translateY(-5px)' }
  const animation = el.animate([start, end], {
    duration: 220,
    easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
    fill: 'forwards',
  })
  animation.finished.then(done, done)
}

export function enterFade(el, done) {
  if (!el.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    done()
    return
  }
  const animation = el.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 140,
    easing: 'ease-out',
  })
  animation.finished.then(done, done)
}

export function leaveFade(el, done) {
  if (!el.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    queueMicrotask(done)
    return
  }
  const animation = el.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 110,
    easing: 'ease-in',
    fill: 'forwards',
  })
  animation.finished.then(done, done)
}
