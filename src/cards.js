const moving = 'data-bili-hf-scrolling'
const quietMs = 100

function cardStyles(isHome, list) {
  const video = '.bili-video-card__wrap > a:is([href^="//www.bilibili.com/video/"],[href^="https://www.bilibili.com/video/"])'
  const link = `${list} ${video}.bili-video-card__image--link`
  const card = `${list}[${moving}] .bili-video-card`
  const image = `${video}:not(:focus-within) > .bili-video-card__image`
  const preview = '.bili-video-card__image--wrap:not(:hover)'
  const cover = `${card} ${image} > ${preview}`
  // Chrome 有时只恢复命中测试，不会把静止指针下的 :hover 交回预览层。
  // 只在滚停后外层悬停、内层还没悬停时重建裁剪边界，命中后规则自行失效。
  const resume = `${list}:not([${moving}]) .bili-video-card ${image}:hover > ${preview}`

  // 首页封面链接的颜色会传给播放器和整棵图标子树。保留最终颜色和淡入淡出。
  const home = isHome ? `
    ${link} { transition-property: none !important; }
    ${link} .bili-video-card__mask { transition-property: opacity, visibility !important; }
    ${link} .bili-watch-later--pip:is(.watch-later-fade-enter-active, .watch-later-fade-leave-active) {
      transition-property: opacity !important;
    }
  ` : ''

  // 只略过新封面的预览层，外层视频链接、已悬停的封面和焦点内的控件继续响应。
  return home + `
    ${cover} { pointer-events: none !important; }
    ${resume} { overflow: clip !important; }
    ${cover} + .bili-video-card__mask {
      visibility: visible !important;
      opacity: 1 !important;
      transition: none !important;
    }
    ${card} :is(.bili-video-card__info--tit, .bili-video-card__info--tit a, .bili-video-card__info--owner) {
      transition: none !important;
    }
  `
}

export function optimizeCards(setSheet, isHome) {
  if (!window.matchMedia?.('(any-hover: hover) and (any-pointer: fine)').matches) return
  const list = isHome ? '.bili-feed4 .feed2' : '.search-layout .search-page'
  // 重载扩展时旧上下文可能来不及清除标记。
  document.querySelectorAll(`${list}[${moving}]`).forEach(node => node.removeAttribute(moving))
  setSheet('cards', cardStyles(isHome, list))
  let timer, active

  // 从轮播、筛选栏或空白处起步时，等第一张卡片经过指针再启用。
  // 只沿事件目标向上找，进入列表后立即撤下临时监听。
  function enterCard(event) {
    const card = event ? event.target.closest?.('.bili-video-card') : document.querySelector('.bili-video-card:hover')
    active = card?.closest(list)
    if (!active) return
    active.setAttribute(moving, '')
    document.removeEventListener('pointerover', enterCard, true)
  }

  function restore() {
    document.removeEventListener('pointerover', enterCard, true)
    document.removeEventListener('pointermove', restore, true)
    active?.removeAttribute(moving)
    active = undefined
  }

  function finish() {
    clearTimeout(timer)
    timer = undefined
    restore()
  }

  function onScroll() {
    // 每段滚动只查询一次文档。主动移动指针后，本轮不再暂缓预览。
    if (timer === undefined) {
      enterCard()
      if (!active) document.addEventListener('pointerover', enterCard, { capture: true, passive: true })
      document.addEventListener('pointermove', restore, { capture: true, passive: true, once: true })
    }
    clearTimeout(timer)
    timer = setTimeout(finish, quietMs)
  }

  document.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('visibilitychange', finish)
  return () => {
    document.removeEventListener('scroll', onScroll)
    document.removeEventListener('visibilitychange', finish)
    finish()
    setSheet('cards', null)
  }
}
