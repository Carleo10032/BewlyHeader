// 只接管搜索分类下划线的像素位移。最终位置仍由站点的内联 left 决定。
const slider = '.search-layout .search-tabs .vui_tabs--navbar > .vui_tabs--nav-slider.vui_tabs--nav-animation'

export function optimizeSearchTabs() {
  let motion
  function move(event) {
    const el = event.target
    if (event.propertyName !== 'left' || event.pseudoElement || !el.matches(slider)) return
    const transition = el.getAnimations().find(a => a.transitionProperty === 'left')
    if (!transition) return
    const effect = transition.effect
    const frames = effect.getKeyframes()
    const { duration, easing, delay } = effect.getTiming()
    if (frames.length !== 2 || !frames.every(k => k.left?.endsWith('px')) || delay || !duration) return

    // 中途反向时延续当前视觉位置，不读取元素几何尺寸。
    let dx = (parseFloat(frames[0].left) - parseFloat(frames[1].left)) *
      (1 - (effect.getComputedTiming().progress ?? 0))
    if (motion?.el === el) {
      dx += motion.dx * (1 - (motion.animation.effect.getComputedTiming().progress ?? 1))
    }
    motion?.animation.cancel()
    transition.cancel()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animation = el.animate([{ translate: dx + 'px' }, { translate: '0px' }], { duration, easing })
    motion = { el, dx, animation }
    animation.onfinish = () => {
      if (motion?.animation === animation) motion = undefined
    }
  }
  document.addEventListener('transitionrun', move, true)
  return () => {
    document.removeEventListener('transitionrun', move, true)
    motion?.animation.cancel()
    motion = undefined
  }
}
