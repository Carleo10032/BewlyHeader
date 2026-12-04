(() => {
  "use strict";

  if (window.__BILI_HF_INITED__) return;
  window.__BILI_HF_INITED__ = true;

  const DEFAULT_SETTINGS = {
    enabled: true,
    hidePromo: true,
    hideDownload: false,
    hideRightText: false,
    hideUseless: true,
    hideFixedChannel: false,
  };

  const SNAPSHOT_SKIP_SELECTOR =
    ".v-popover, .v-popover-content, .search-panel, iframe, script, .header-entry-avatar";
  const HEADER_BAR_SELECTOR = ".bili-header__bar, .bili-header__menu";
  const MAX_COMPACT_CACHE_SIZE = 64;
  const HEADER_MOUNT_TIMEOUT_MS = 6000;
  const RESIZE_RELAX_DEBOUNCE_MS = 120;
  const RESIZE_LARGE_DELTA_PX = 80;

  const root = document.documentElement;
  let settings = { ...DEFAULT_SETTINGS };
  let currentCompactLevel = 0;
  let isMeasuring = false;
  let evalRafId = 0;
  let pendingFullProbe = false;
  let relaxTimerId = 0;
  let resizeRelaxTimerId = 0;
  let headerEntriesDirty = true;
  let lastObservedViewportWidth = 0;
  let boundHeader = null;
  let boundBar = null;
  let headerAttrObserver = null;
  let entryObserver = null;
  let entryObserverBroad = false;
  let bodyObserver = null;
  let bodyObserverStopTimerId = 0;
  let bodyObserverLoadBound = false;
  let bodyObserverDomReadyBound = false;
  const compactLevelCache = new Map();

  // 首页顶栏收起平滑淡出快照状态（避免透明/白底切换时文字与图标颜色闪烁）
  const GHOST_HEADER_CLASS = "bili-hf-ghost-header";
  let cachedSlideDownBar = null;
  let cachedSnapshotMeta = "";
  let captureSnapshotTimerId = 0;
  let captureSnapshotIdleId = 0;
  let activeGhostHeader = null;
  let activeGhostTimer = 0;
  let ghostFadeRaf1 = 0;
  let ghostFadeRaf2 = 0;
  let prevHeaderSlideDown = false;

  function stripLocalePathname(pathname) {
    return (
      pathname.replace(/^\/(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)(?=\/|$)/i, "") ||
      "/"
    );
  }

  function getPageType() {
    const host = window.location.hostname;
    if (host !== "www.bilibili.com" && host !== "bilibili.com") {
      return "";
    }
    const path = stripLocalePathname(window.location.pathname);
    if (path === "/" || path === "/index.html") {
      return "home";
    }
    if (
      path.startsWith("/video/") ||
      path.startsWith("/list/") ||
      path.startsWith("/medialist/play/") ||
      path.startsWith("/bangumi/play/") ||
      path.startsWith("/festival/")
    ) {
      return "video";
    }
    return "";
  }

  function setRootAttr(name, value) {
    if (value === null || value === "") {
      if (root.hasAttribute(name)) {
        root.removeAttribute(name);
      }
      return;
    }
    if (root.getAttribute(name) !== value) {
      root.setAttribute(name, value);
    }
  }

  function applySettingsToDom() {
    const active = settings.enabled !== false;
    const pageType = getPageType();

    setRootAttr("data-bili-hf-page", pageType);
    setRootAttr("data-bili-hf-hide-promo", active && settings.hidePromo ? "1" : "0");
    setRootAttr("data-bili-hf-smart-fit", active ? "1" : "0");
    setRootAttr("data-bili-hf-hide-download", active && settings.hideDownload ? "1" : "0");
    setRootAttr("data-bili-hf-hide-right-text", active && settings.hideRightText ? "1" : "0");
    setRootAttr(
      "data-bili-hf-hide-useless",
      active && settings.hideUseless !== false ? "1" : "0"
    );
    setRootAttr(
      "data-bili-hf-hide-fixed-channel",
      active && settings.hideFixedChannel ? "1" : "0"
    );

    if (!active) {
      cancelRelaxTimer();
      cancelResizeRelaxTimer();
      setCompactLevel(0);
      removeGhostHeader();
      invalidateSlideDownSnapshot();
    }
  }

  function getHeaderElements() {
    if (boundHeader && boundHeader.isConnected && boundBar && boundBar.isConnected) {
      return { header: boundHeader, bar: boundBar };
    }
    const header = document.querySelector(`.bili-header:not(.${GHOST_HEADER_CLASS})`);
    const bar =
      (header && header.querySelector(".bili-header__bar")) ||
      document.querySelector(".bili-header__menu");
    return { header, bar };
  }

  function setCompactLevel(level, targetHeader) {
    currentCompactLevel = level;
    const header =
      targetHeader ||
      (boundHeader && boundHeader.isConnected ? boundHeader : null) ||
      document.querySelector(`.bili-header:not(.${GHOST_HEADER_CLASS})`);
    if (!header) return;
    if (level > 0) {
      const val = String(level);
      if (header.getAttribute("data-bili-hf-compact") !== val) {
        header.setAttribute("data-bili-hf-compact", val);
      }
    } else if (header.hasAttribute("data-bili-hf-compact")) {
      header.removeAttribute("data-bili-hf-compact");
    }
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function cancelRelaxTimer() {
    if (relaxTimerId) {
      window.clearTimeout(relaxTimerId);
      relaxTimerId = 0;
    }
  }

  function cancelResizeRelaxTimer() {
    if (resizeRelaxTimerId) {
      window.clearTimeout(resizeRelaxTimerId);
      resizeRelaxTimerId = 0;
    }
  }

  function removeGhostHeader() {
    if (ghostFadeRaf1) {
      window.cancelAnimationFrame(ghostFadeRaf1);
      ghostFadeRaf1 = 0;
    }
    if (ghostFadeRaf2) {
      window.cancelAnimationFrame(ghostFadeRaf2);
      ghostFadeRaf2 = 0;
    }
    if (activeGhostTimer) {
      window.clearTimeout(activeGhostTimer);
      activeGhostTimer = 0;
    }
    if (activeGhostHeader) {
      activeGhostHeader.remove();
      activeGhostHeader = null;
    }
  }

  function cancelSnapshotCapture() {
    if (captureSnapshotTimerId) {
      window.clearTimeout(captureSnapshotTimerId);
      captureSnapshotTimerId = 0;
    }
    if (captureSnapshotIdleId && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(captureSnapshotIdleId);
      captureSnapshotIdleId = 0;
    }
  }

  function invalidateSlideDownSnapshot() {
    cancelSnapshotCapture();
    cachedSlideDownBar = null;
    cachedSnapshotMeta = "";
  }

  function getSnapshotMeta() {
    return `${currentCompactLevel}|${settings.hidePromo ? 1 : 0}|${settings.hideDownload ? 1 : 0}|${settings.hideRightText ? 1 : 0}`;
  }

  // 轻量级过滤克隆：跳过体积庞大的隐藏浮层（.v-popover / .search-panel 等），避免主线程卡顿
  function cloneNodeFiltered(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return document.createTextNode(node.nodeValue || "");
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return null;
    }
    if (node.matches(SNAPSHOT_SKIP_SELECTOR)) {
      return null;
    }
    if (
      node.tagName === "SOURCE" &&
      node.parentElement &&
      node.parentElement.tagName === "PICTURE"
    ) {
      return null;
    }

    const clone = node.cloneNode(false);

    if (clone.classList && clone.classList.contains("header-avatar-wrap--container")) {
      clone.classList.remove("mini-avatar--small", "mini-avatar--large");
      clone.classList.add("mini-avatar--init");
    }

    if (node.tagName === "IMG") {
      const src = node.currentSrc || node.getAttribute("src") || "";
      if (src) {
        clone.setAttribute("src", src);
      }
      clone.removeAttribute("srcset");
      clone.removeAttribute("loading");
      clone.removeAttribute("onload");
      clone.removeAttribute("onerror");
      clone.loading = "eager";
      clone.decoding = "sync";
      if (typeof clone.decode === "function") {
        clone.decode().catch(() => {});
      }
      return clone;
    }

    for (let child = node.firstChild; child; child = child.nextSibling) {
      const childClone = cloneNodeFiltered(child);
      if (childClone) {
        clone.appendChild(childClone);
      }
    }
    return clone;
  }

  function scheduleSlideDownSnapshot(header, bar) {
    cancelSnapshotCapture();
    if (
      settings.enabled === false ||
      getPageType() !== "home" ||
      prefersReducedMotion() ||
      !header ||
      !bar ||
      !header.classList.contains("bili-header--slide-down")
    ) {
      return;
    }

    const meta = getSnapshotMeta();
    if (cachedSlideDownBar && cachedSnapshotMeta === meta) {
      return;
    }

    // 延后到下滑动画与初始滚动脉冲结束后再在空闲期生成快照，不占用滚动主线程帧
    captureSnapshotTimerId = window.setTimeout(() => {
      captureSnapshotTimerId = 0;
      const runCapture = () => {
        captureSnapshotIdleId = 0;
        if (
          settings.enabled === false ||
          getPageType() !== "home" ||
          prefersReducedMotion() ||
          !header.isConnected ||
          !bar.isConnected ||
          !header.classList.contains("bili-header--slide-down")
        ) {
          return;
        }
        const latestMeta = getSnapshotMeta();
        if (cachedSlideDownBar && cachedSnapshotMeta === latestMeta) {
          return;
        }
        cachedSlideDownBar = cloneNodeFiltered(bar);
        cachedSnapshotMeta = latestMeta;
      };

      if (typeof window.requestIdleCallback === "function") {
        captureSnapshotIdleId = window.requestIdleCallback(runCapture, { timeout: 800 });
      } else {
        runCapture();
      }
    }, 400);
  }

  function playHeaderRetractGhost(header, bar) {
    removeGhostHeader();
    cancelSnapshotCapture();
    if (
      settings.enabled === false ||
      getPageType() !== "home" ||
      prefersReducedMotion() ||
      !header ||
      !header.isConnected ||
      !cachedSlideDownBar
    ) {
      return;
    }

    // 直接复用已预解码的快照节点，避免重复 cloneNode 导致头像 <img> 重新解码闪烁
    const barSnapshot = cachedSlideDownBar;
    if (bar) {
      const realInput = bar.querySelector(".nav-search-input");
      const ghostInput = barSnapshot.querySelector(".nav-search-input");
      if (realInput && ghostInput) {
        ghostInput.value = realInput.value;
      }
    }

    const ghost = document.createElement("div");
    ghost.className = `bili-header bili-header--large bili-header--slide-down ${GHOST_HEADER_CLASS}`;
    if (currentCompactLevel > 0) {
      ghost.setAttribute("data-bili-hf-compact", String(currentCompactLevel));
    }
    ghost.setAttribute("aria-hidden", "true");
    ghost.appendChild(barSnapshot);

    header.insertAdjacentElement("afterend", ghost);
    activeGhostHeader = ghost;

    // 使用双 rAF 触发淡出，避免同步强制重排（offsetHeight）拖慢回顶滚动
    ghostFadeRaf1 = window.requestAnimationFrame(() => {
      ghostFadeRaf1 = 0;
      ghostFadeRaf2 = window.requestAnimationFrame(() => {
        ghostFadeRaf2 = 0;
        if (activeGhostHeader === ghost) {
          ghost.classList.add("is-fading");
        }
      });
    });

    const cleanup = () => {
      if (activeGhostHeader === ghost) {
        removeGhostHeader();
      }
    };
    ghost.addEventListener("transitionend", (ev) => {
      if (ev.target === barSnapshot && ev.propertyName === "opacity") {
        cleanup();
      }
    });
    activeGhostTimer = window.setTimeout(cleanup, 260);
  }

  function handleHeaderSlideDownChange(header, bar) {
    const isNowSlideDown = !!(header && header.classList.contains("bili-header--slide-down"));
    if (isNowSlideDown === prevHeaderSlideDown) return false;
    prevHeaderSlideDown = isNowSlideDown;

    if (isNowSlideDown) {
      cancelRelaxTimer();
      removeGhostHeader();
      scheduleSlideDownSnapshot(header, bar);
    } else {
      playHeaderRetractGhost(header, bar);
      // 回到顶部并完成淡出后，仅当顶部状态尚未命中缓存时延迟检查是否可回退到更宽松档位
      if (currentCompactLevel > 0) {
        const vw = lastObservedViewportWidth || document.documentElement.clientWidth;
        const isMini = !!(header && header.classList.contains("bili-header--mini"));
        if (!compactLevelCache.has(getCompactCacheKey(vw, false, isMini))) {
          cancelRelaxTimer();
          relaxTimerId = window.setTimeout(() => {
            relaxTimerId = 0;
            scheduleEvaluate(true);
          }, 280);
        }
      }
    }
    return true;
  }

  function markHeaderEntries(bar) {
    if (!bar || !headerEntriesDirty) return;

    const leftItems = bar.querySelectorAll(
      ".left-entry .left-entry__item, .left-entry > li, .left-entry .v-popover-wrap"
    );
    for (let i = 0; i < leftItems.length; i++) {
      const el = leftItems[i];
      if (
        el.getAttribute("data-bili-hf-promo") !== "1" &&
        (el.classList.contains("left-loc-entry") ||
          el.querySelector(".loc-moveclip, .loc-entry") !== null)
      ) {
        el.setAttribute("data-bili-hf-promo", "1");
      }
      if (el.getAttribute("data-bili-hf-download") !== "1") {
        const hasAppLink = el.querySelector('a[href*="app.bilibili.com"]') !== null;
        const text = (el.textContent || "").trim();
        if (hasAppLink || text === "下载客户端") {
          el.setAttribute("data-bili-hf-download", "1");
        }
      }
    }

    const rightItems = bar.querySelectorAll(".right-entry .right-entry-item");
    for (let i = 0; i < rightItems.length; i++) {
      const el = rightItems[i];
      if (
        el.getAttribute("data-bili-hf-upload") !== "1" &&
        el.querySelector(".header-upload-entry") !== null
      ) {
        el.setAttribute("data-bili-hf-upload", "1");
      }
    }

    if (leftItems.length > 0) {
      headerEntriesDirty = false;
    }
  }

  function getHeaderStateFlags(header, bar) {
    const isSlideDown = !!(
      (header && header.classList.contains("bili-header--slide-down")) ||
      (bar && bar.classList.contains("slide-down"))
    );
    const isMini = !!(header && header.classList.contains("bili-header--mini"));
    return { isSlideDown, isMini };
  }

  function getCompactCacheKey(vw, isSlideDown, isMini) {
    return `${vw}|${isSlideDown ? 1 : 0}|${isMini ? 1 : 0}|${settings.hidePromo ? 1 : 0}|${settings.hideDownload ? 1 : 0}|${settings.hideRightText ? 1 : 0}`;
  }

  function clearCompactCache() {
    compactLevelCache.clear();
  }

  function setCompactCache(key, level) {
    if (compactLevelCache.size >= MAX_COMPACT_CACHE_SIZE && !compactLevelCache.has(key)) {
      compactLevelCache.clear();
    }
    compactLevelCache.set(key, level);
  }

  function isBarOverflowing(bar, uploadBtn, rightEntry, viewportWidth) {
    if (!viewportWidth) return false;

    const barRect = bar.getBoundingClientRect();
    if (barRect.width === 0) return false;

    const allowedRight = Math.min(barRect.right, viewportWidth) - 2;

    if (barRect.right > viewportWidth + 1) {
      return true;
    }

    if (bar.scrollWidth > bar.clientWidth + 1) {
      return true;
    }

    if (uploadBtn) {
      const r = uploadBtn.getBoundingClientRect();
      if (r.width > 0 && r.right > allowedRight) {
        return true;
      }
    }

    if (rightEntry) {
      const r = rightEntry.getBoundingClientRect();
      if (r.width > 0 && r.right > allowedRight) {
        return true;
      }
    }

    return false;
  }

  function prewarmSlideDownCache(bar, vw, isSlideDown, isMini, chosenLevel) {
    if (isSlideDown) return;
    // L3 已是最紧凑档位，下滑时必然同为 L3；其余档位若搜索框仍有 >=32px 弹性余量，可吸收下滑 Logo 宽度差
    if (chosenLevel === 3) {
      setCompactCache(getCompactCacheKey(vw, true, isMini), 3);
      return;
    }
    const searchBar = bar.querySelector(".center-search-container .center-search__bar");
    if (!searchBar) return;
    const minSearchWidth = chosenLevel === 0 ? 220 : chosenLevel === 1 ? 145 : 100;
    if (searchBar.getBoundingClientRect().width >= minSearchWidth + 32) {
      setCompactCache(getCompactCacheKey(vw, true, isMini), chosenLevel);
    }
  }

  function evaluateLayout() {
    evalRafId = 0;
    const forceFullProbe = pendingFullProbe;
    pendingFullProbe = false;

    const { header, bar } = getHeaderElements();
    if (!bar) {
      if ((boundHeader && !boundHeader.isConnected) || (boundBar && !boundBar.isConnected)) {
        disconnectHeaderObservers();
        boundHeader = null;
        boundBar = null;
        watchForHeaderMount();
      }
      return;
    }

    if (header !== boundHeader || bar !== boundBar) {
      bindHeaderObservers(header, bar);
    }

    markHeaderEntries(bar);

    if (settings.enabled === false) {
      setCompactLevel(0, header);
      return;
    }

    const vw = document.documentElement.clientWidth;
    if (!vw) return;
    lastObservedViewportWidth = vw;

    const { isSlideDown, isMini } = getHeaderStateFlags(header, bar);
    const cacheKey = getCompactCacheKey(vw, isSlideDown, isMini);

    // O(1) 缓存命中路径：零 getBoundingClientRect、零 scrollWidth、零强制布局
    if (!forceFullProbe && compactLevelCache.has(cacheKey)) {
      const cachedLevel = compactLevelCache.get(cacheKey);
      if (cachedLevel !== currentCompactLevel) {
        setCompactLevel(cachedLevel, header);
        invalidateSlideDownSnapshot();
        if (isSlideDown) {
          scheduleSlideDownSnapshot(header, bar);
        }
      }
      return;
    }

    const uploadBtn = bar.querySelector(
      ".right-upload-entry, .header-upload-entry, .upload-entry__trigger"
    );
    const rightEntry = bar.querySelector(".right-entry");
    const prevLevel = currentCompactLevel;

    // 零变更快速路径：当前档位未溢出且无需尝试放宽档位时，不修改任何 DOM 属性
    const currentlyOverflowing = isBarOverflowing(bar, uploadBtn, rightEntry, vw);
    if (!currentlyOverflowing && (!forceFullProbe || prevLevel === 0)) {
      setCompactCache(cacheKey, prevLevel);
      prewarmSlideDownCache(bar, vw, isSlideDown, isMini, prevLevel);
      return;
    }

    const measureTarget = header || bar;
    isMeasuring = true;
    measureTarget.setAttribute("data-bili-hf-measuring", "1");

    try {
      let chosenLevel = 3;
      if (currentlyOverflowing) {
        for (let level = prevLevel + 1; level <= 3; level++) {
          setCompactLevel(level, header);
          if (!isBarOverflowing(bar, uploadBtn, rightEntry, vw)) {
            chosenLevel = level;
            break;
          }
        }
      } else {
        chosenLevel = prevLevel;
        for (let level = 0; level < prevLevel; level++) {
          setCompactLevel(level, header);
          if (!isBarOverflowing(bar, uploadBtn, rightEntry, vw)) {
            chosenLevel = level;
            break;
          }
        }
      }
      setCompactLevel(chosenLevel, header);
    } finally {
      measureTarget.removeAttribute("data-bili-hf-measuring");
      isMeasuring = false;
    }

    setCompactCache(cacheKey, currentCompactLevel);
    prewarmSlideDownCache(bar, vw, isSlideDown, isMini, currentCompactLevel);

    if (currentCompactLevel !== prevLevel) {
      invalidateSlideDownSnapshot();
      if (header && header.classList.contains("bili-header--slide-down")) {
        scheduleSlideDownSnapshot(header, bar);
      }
    }
  }

  function scheduleEvaluate(forceFullProbe = false) {
    if (forceFullProbe) {
      pendingFullProbe = true;
    }
    if (isMeasuring || evalRafId) return;
    evalRafId = window.requestAnimationFrame(evaluateLayout);
  }

  function isLogoSwapNode(node) {
    if (node.nodeType === Node.COMMENT_NODE) return true;
    if (node.nodeType !== Node.ELEMENT_NODE) return false;
    return (
      node.classList.contains("home-page-entry") ||
      node.classList.contains("home-page-panel-entry") ||
      node.classList.contains("mini-header__title")
    );
  }

  function isScrollLogoSwapMutation(mutation) {
    if (mutation.addedNodes.length === 0 && mutation.removedNodes.length === 0) {
      return true;
    }
    for (let i = 0; i < mutation.addedNodes.length; i++) {
      if (!isLogoSwapNode(mutation.addedNodes[i])) return false;
    }
    for (let i = 0; i < mutation.removedNodes.length; i++) {
      if (!isLogoSwapNode(mutation.removedNodes[i])) return false;
    }
    return true;
  }

  function attachEntryObserver(bar) {
    if (!entryObserver || !bar) return;
    const leftEntry = bar.querySelector(".left-entry");
    const rightEntry =
      bar.querySelector(".right-entry__main") || bar.querySelector(".right-entry");

    entryObserver.disconnect();
    if (leftEntry || rightEntry) {
      // 仅浅监听左右入口的直接子项增删（subtree: false, attributes: false），悬停/弹窗/头像动画零回调
      if (leftEntry) entryObserver.observe(leftEntry, { childList: true });
      if (rightEntry) entryObserver.observe(rightEntry, { childList: true });
      entryObserverBroad = false;
    } else {
      entryObserver.observe(bar, { childList: true, subtree: true });
      entryObserverBroad = true;
    }
  }

  function disconnectHeaderObservers() {
    if (headerAttrObserver) {
      headerAttrObserver.disconnect();
      headerAttrObserver = null;
    }
    if (entryObserver) {
      entryObserver.disconnect();
      entryObserver = null;
    }
    entryObserverBroad = false;
  }

  function bindHeaderObservers(header, bar) {
    stopBodyObserver();
    disconnectHeaderObservers();

    boundHeader = header;
    boundBar = bar;
    headerEntriesDirty = true;

    if (header) {
      prevHeaderSlideDown = header.classList.contains("bili-header--slide-down");
      let prevHeaderMini = header.classList.contains("bili-header--mini");
      if (prevHeaderSlideDown && bar) {
        scheduleSlideDownSnapshot(header, bar);
      }
      headerAttrObserver = new MutationObserver(() => {
        const slideChanged = handleHeaderSlideDownChange(header, bar);
        const isNowMini = header.classList.contains("bili-header--mini");
        const miniChanged = isNowMini !== prevHeaderMini;
        prevHeaderMini = isNowMini;
        if (isMeasuring || (!slideChanged && !miniChanged)) return;

        // 滚动切换吸顶状态时优先走 O(1) 缓存，命中时彻底跳过 rAF 与任何布局读取
        const vw = lastObservedViewportWidth || document.documentElement.clientWidth;
        const { isSlideDown, isMini } = getHeaderStateFlags(header, bar);
        const cached = compactLevelCache.get(getCompactCacheKey(vw, isSlideDown, isMini));
        if (cached !== undefined) {
          if (cached !== currentCompactLevel) {
            setCompactLevel(cached, header);
          }
          return;
        }
        scheduleEvaluate(false);
      });
      headerAttrObserver.observe(header, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    if (bar) {
      entryObserver = new MutationObserver((mutations) => {
        if (isMeasuring) return;
        if (entryObserverBroad) {
          attachEntryObserver(bar);
          if (!entryObserverBroad) {
            headerEntriesDirty = true;
            clearCompactCache();
            scheduleEvaluate(true);
            return;
          }
        }
        let hasRealEntryChange = false;
        for (let i = 0; i < mutations.length; i++) {
          if (!isScrollLogoSwapMutation(mutations[i])) {
            hasRealEntryChange = true;
            break;
          }
        }
        if (hasRealEntryChange) {
          headerEntriesDirty = true;
          clearCompactCache();
          invalidateSlideDownSnapshot();
          scheduleEvaluate(true);
        }
      });
      attachEntryObserver(bar);
    }
  }

  function stopBodyObserver() {
    if (bodyObserverStopTimerId) {
      window.clearTimeout(bodyObserverStopTimerId);
      bodyObserverStopTimerId = 0;
    }
    if (bodyObserver) {
      bodyObserver.disconnect();
      bodyObserver = null;
    }
  }

  function scheduleBodyObserverAutoStop() {
    if (bodyObserverStopTimerId) {
      window.clearTimeout(bodyObserverStopTimerId);
      bodyObserverStopTimerId = 0;
    }
    const armTimer = () => {
      if (!bodyObserver || bodyObserverStopTimerId) return;
      // 直播间/创作中心等不含 .bili-header__bar 的子站在页面加载完毕后自动断开，避免常驻监听弹幕/列表变动
      bodyObserverStopTimerId = window.setTimeout(() => {
        bodyObserverStopTimerId = 0;
        stopBodyObserver();
      }, HEADER_MOUNT_TIMEOUT_MS);
    };
    if (document.readyState === "complete") {
      armTimer();
    } else if (!bodyObserverLoadBound) {
      bodyObserverLoadBound = true;
      window.addEventListener(
        "load",
        () => {
          bodyObserverLoadBound = false;
          armTimer();
        },
        { once: true, passive: true }
      );
    }
  }

  function tryBindHeader() {
    const { header, bar } = getHeaderElements();
    if (bar) {
      if (header !== boundHeader || bar !== boundBar) {
        bindHeaderObservers(header, bar);
      } else {
        stopBodyObserver();
      }
      markHeaderEntries(bar);
      scheduleEvaluate(true);
      return true;
    }
    return false;
  }

  function watchForHeaderMount() {
    if (tryBindHeader()) return;

    const startObserving = () => {
      bodyObserverDomReadyBound = false;
      if (tryBindHeader() || !document.body) return;

      if (!bodyObserver) {
        bodyObserver = new MutationObserver((records) => {
          // 仅检查新增子树，避免在无顶栏子站或异步加载期间反复全页 querySelector
          for (const record of records) {
            for (const node of record.addedNodes) {
              if (!(node instanceof Element)) continue;
              if (
                node.matches(HEADER_BAR_SELECTOR) ||
                (node.firstElementChild && node.querySelector(HEADER_BAR_SELECTOR))
              ) {
                if (tryBindHeader()) stopBodyObserver();
                return;
              }
            }
          }
        });
        bodyObserver.observe(document.body, {
          childList: true,
          subtree: true,
        });
      }
      scheduleBodyObserverAutoStop();
    };

    if (document.body) {
      startObserving();
    } else if (!bodyObserverDomReadyBound) {
      bodyObserverDomReadyBound = true;
      document.addEventListener("DOMContentLoaded", startObserving, { once: true });
    }
  }

  // 1. 立即写入默认属性，防止首屏闪烁
  applySettingsToDom();

  // 2. 读取持久化配置
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      const nextSettings = { ...DEFAULT_SETTINGS, ...stored };
      let changed = false;
      for (const key of Object.keys(DEFAULT_SETTINGS)) {
        if (nextSettings[key] !== settings[key]) {
          changed = true;
          break;
        }
      }
      if (!changed) return;
      settings = nextSettings;
      clearCompactCache();
      invalidateSlideDownSnapshot();
      applySettingsToDom();
      scheduleEvaluate(true);
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "sync") return;
      let changed = false;
      for (const key of Object.keys(DEFAULT_SETTINGS)) {
        if (changes[key] && changes[key].newValue !== settings[key]) {
          settings[key] = changes[key].newValue;
          changed = true;
        }
      }
      if (changed) {
        clearCompactCache();
        invalidateSlideDownSnapshot();
        applySettingsToDom();
        scheduleEvaluate(true);
      }
    });
  }

  // 3. 监听窗口缩放与资源加载完成（不注册 scroll 监听，滚动全程零 JS 开销）
  window.addEventListener(
    "resize",
    () => {
      if (settings.enabled === false) return;
      const vw = document.documentElement.clientWidth;
      const prevVw = lastObservedViewportWidth;
      const delta = vw - prevVw;
      if (Math.abs(delta) < 1) return;
      lastObservedViewportWidth = vw;

      if (cachedSlideDownBar || captureSnapshotTimerId || captureSnapshotIdleId) {
        invalidateSlideDownSnapshot();
      }

      // 首次测量或缩小窗口：立即检查并在溢出时收紧，防止顶栏被裁切
      if (prevVw === 0 || delta < 0) {
        cancelResizeRelaxTimer();
        scheduleEvaluate(false);
        return;
      }

      // 放大窗口：大幅跳变（如最大化）立即探测放宽；小步拖拽防抖后再探测/预热缓存，避免每帧强制重排
      const shouldProbeRelax = currentCompactLevel > 0;
      if (shouldProbeRelax && delta >= RESIZE_LARGE_DELTA_PX) {
        cancelResizeRelaxTimer();
        scheduleEvaluate(true);
      } else {
        cancelResizeRelaxTimer();
        resizeRelaxTimerId = window.setTimeout(() => {
          resizeRelaxTimerId = 0;
          scheduleEvaluate(shouldProbeRelax);
        }, RESIZE_RELAX_DEBOUNCE_MS);
      }
    },
    { passive: true }
  );
  window.addEventListener(
    "load",
    () => {
      clearCompactCache();
      scheduleEvaluate(true);
    },
    { passive: true }
  );
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready
      .then(() => {
        clearCompactCache();
        scheduleEvaluate(true);
      })
      .catch(() => {});
  }

  let routeResetScheduled = false;
  let lastRoutePathname = stripLocalePathname(window.location.pathname);
  let lastRoutePageType = getPageType();

  function resetRouteState() {
    routeResetScheduled = false;
    const nextPathname = stripLocalePathname(window.location.pathname);
    const nextPageType = getPageType();
    const pathnameChanged = nextPathname !== lastRoutePathname;
    const pageTypeChanged = nextPageType !== lastRoutePageType;
    lastRoutePathname = nextPathname;
    lastRoutePageType = nextPageType;

    const hasConnectedHeader = !!(
      boundBar &&
      boundBar.isConnected &&
      (!boundHeader || boundHeader.isConnected)
    );

    // 仅 query/hash 变化（如视频页 replaceState 清理参数或切分 P）且顶栏仍在 DOM 中时，无需清缓存与重绑监听
    if (!pathnameChanged && !pageTypeChanged && hasConnectedHeader) {
      return;
    }

    cancelRelaxTimer();
    cancelResizeRelaxTimer();
    removeGhostHeader();
    clearCompactCache();
    invalidateSlideDownSnapshot();

    if (!hasConnectedHeader) {
      disconnectHeaderObservers();
      boundHeader = null;
      boundBar = null;
    }

    applySettingsToDom();
    if (!hasConnectedHeader) {
      watchForHeaderMount();
    }
    scheduleEvaluate(true);
  }

  function handleRouteChange() {
    // 使用 microtask 合并同一事件循环内的连续导航，既防抖又不受 rAF 暂停或 isMeasuring 阻塞
    if (routeResetScheduled) return;
    routeResetScheduled = true;
    if (typeof queueMicrotask === "function") {
      queueMicrotask(resetRouteState);
    } else {
      Promise.resolve().then(resetRouteState);
    }
  }

  if (
    typeof window.navigation !== "undefined" &&
    window.navigation &&
    typeof window.navigation.addEventListener === "function"
  ) {
    window.navigation.addEventListener("currententrychange", handleRouteChange);
  } else {
    window.addEventListener("popstate", handleRouteChange);
    window.addEventListener("hashchange", handleRouteChange);
  }

  watchForHeaderMount();
})();
