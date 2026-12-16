/**
 * 为 Shadow DOM 内部文本输入框隔离键盘事件冒泡：
 * B 站播放器通过 document.activeElement 判断是否正在输入，Shadow DOM 下看到的宿主是 DIV。
 * 阻止内部输入产生的 keydown/keypress 以及配对的 keyup 继续冒泡到 window，
 * 同时不拦截聚焦前就按住的按键 keyup，避免播放器长按状态卡死。
 */
export function createKeyboardShield() {
  const activeCodes = new Set()

  function onKeydown(event) {
    if (event.code) activeCodes.add(event.code)
    event.stopPropagation()
  }

  function onKeypress(event) {
    event.stopPropagation()
  }

  function onKeyup(event) {
    if (!event.code || activeCodes.has(event.code)) {
      if (event.code) activeCodes.delete(event.code)
      event.stopPropagation()
    }
  }

  function onBlur() {
    activeCodes.clear()
  }

  return { onKeydown, onKeypress, onKeyup, onBlur }
}
