export function clampPanelToViewport(panelEl, margin = 12) {
  if (!panelEl || typeof panelEl.getBoundingClientRect !== 'function') return
  panelEl.style.setProperty('--bh-shift-x', '0px')
  const rect = panelEl.getBoundingClientRect()
  const vw = window.innerWidth || document.documentElement?.clientWidth || 0
  const width = Math.max(rect.width, panelEl.offsetWidth || 0)
  if (!vw || !width) return

  const right = Math.max(rect.right, rect.left + width)
  let shift = 0
  if (right > vw - margin) {
    shift = vw - margin - right
  }
  if (rect.left + shift < margin) {
    shift = margin - rect.left
  }
  shift = Math.round(shift)
  if (shift !== 0) {
    panelEl.style.setProperty('--bh-shift-x', `${shift}px`)
  }
  return shift
}
