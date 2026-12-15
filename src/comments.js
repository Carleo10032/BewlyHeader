// 只预热首屏附近且仍显示加载占位符的原生评论组件。
export function scheduleComments(setSheet) {
  let idle, frame, retry
  let attempts = 0
  function remove() {
    setSheet('comments', null)
    document.removeEventListener('visibilitychange', remove)
    cancelAnimationFrame(frame)
    frame = undefined
  }
  function prepare() {
    idle = undefined
    // 后台新开的标签可能在首次空闲回调时仍不可见，等切回再检查位置。
    if (document.visibilityState !== 'visible') {
      document.addEventListener('visibilitychange', schedule, { once: true })
      return
    }
    if (window.scrollY !== 0 || document.fullscreenElement) return
    const host = document.querySelector('#commentapp > bili-comments')
    // 视频页常在 load 之后才挂载评论，最多再等 4 次，不保留常驻观察器。
    const root = host?.shadowRoot
    if (root?.querySelector('bili-comment-thread-renderer')) return
    if (!root?.querySelector('#spinner-container')) {
      if (!root?.querySelector('#contents') && attempts++ < 4) {
        retry = setTimeout(schedule, 300)
      }
      return
    }
    const { top, width } = host.getBoundingClientRect()
    const gap = top - window.innerHeight
    if (!width || gap < 0 || gap > 400) return

    // 向上扩展组件的可见性检测范围，等量内边距保持内容原位。
    // 由站点自行请求首批评论，下一次绘制后撤下，不监听滚动。
    const distance = Math.ceil(gap) + 24
    setSheet('comments', `#commentapp > bili-comments {
      display: block;
      position: relative;
      top: -${distance}px;
      padding-top: ${distance}px;
      margin-bottom: -${distance}px;
      pointer-events: none;
    }`)
    document.addEventListener('visibilitychange', remove, { once: true })
    frame = requestAnimationFrame(() => { frame = requestAnimationFrame(remove) })
  }
  function schedule() {
    idle = requestIdleCallback(prepare)
  }
  if (document.readyState === 'complete') schedule()
  else window.addEventListener('load', schedule, { once: true })

  return () => {
    window.removeEventListener('load', schedule)
    document.removeEventListener('visibilitychange', schedule)
    clearTimeout(retry)
    if (idle !== undefined) cancelIdleCallback(idle)
    if (frame !== undefined) remove()
  }
}
