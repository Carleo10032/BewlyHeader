// Keep the outgoing DOM only for the animation. It must not intercept a
// pointer moving to the next menu, or remain in keyboard navigation.
export function leavePanel(el, done) {
  if (!el.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    done()
    return
  }
  el.inert = true
  el.style.pointerEvents = 'none'
  // Freeze a partially entered panel so a quick exit never flashes to full opacity.
  for (const animation of el.getAnimations?.() ?? []) {
    if (animation.animationName === 'bh-pop-in') animation.pause()
  }
  const end = { opacity: 0, transform: 'translateY(-5px)' }
  const animation = el.animate([{}, end], { duration: 300, easing: 'ease', fill: 'forwards' })
  animation.finished.then(done, done)
}
