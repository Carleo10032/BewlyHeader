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

  const BLOCKED_CARD_CLASS = "bili-hf-blocked-card";
  const HOME_VIDEO_CARD_CLASS = "bili-video-card";
  const HOME_SLOT_SELECTOR = ".feed-card, .bili-feed-card";
  const HOME_USELESS_INNER_SELECTOR = [
    ".bili-video-card.is-rcmd:not(.enable-no-interest)",
    ".bili-video-card__info--ad",
    ".bili-video-card__info--creative-ad",
    'a[href*="cm.bilibili.com"]',
  ].join(", ");
  const VIDEO_SLOT_SELECTOR = ".video-page-card-small";
  const VIDEO_USELESS_INNER_SELECTOR = [
    ".bili-video-card__info--ad",
    ".bili-video-card__info--creative-ad",
    'a[href*="cm.bilibili.com"]',
  ].join(", ");
  const CARD_OBSERVER_OPTIONS = {
    attributeFilter: ["class"],
    attributes: true,
    childList: true,
    subtree: true,
  };
  const BROAD_CARD_OBSERVER_OPTIONS = {
    childList: true,
    subtree: true,
  };
  const MAX_PENDING_ROOTS = 100;
  const SNAPSHOT_SKIP_SELECTOR =
    ".v-popover, .v-popover-content, .search-panel, iframe, script, .header-entry-avatar";

  const root = document.documentElement;
  let settings = { ...DEFAULT_SETTINGS };
  let currentCompactLevel = 0;
  let isMeasuring = false;
  let evalRafId = 0;
  let pendingFullProbe = false;
  let relaxTimerId = 0;
  let headerEntriesDirty = true;
  let lastObservedViewportWidth = 0;
  let boundHeader = null;
  let boundBar = null;
  let headerAttrObserver = null;
  let entryObserver = null;
  let entryObserverBroad = false;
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

  // 首页/视频页广告卡片外层槽位标记状态（参照 BewlyCat blockUselessFeedCards）
  let cardBlockerMode = "";
  let cardObserver = null;
  let cardObserveRoot = null;
  let cardObserveBroad = false;
  let cardFlushFrame = 0;
  let cardFullScanPending = false;
  const cardPendingRoots = new Set();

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

  function getPreferredCardObserveRoot(mode) {
    if (mode === "home") {
      const container = document.querySelector(
        ".recommended-container_floor-aside .container"
      );
      if (container) return container;
      const firstFeedCard =
        document.querySelector(".feed-card") ||
        document.querySelector(".bili-feed-card");
      return (firstFeedCard && firstFeedCard.parentElement) || null;
    }
    if (mode === "video") {
      return (
        document.querySelector(".recommend-list-v1") ||
        document.querySelector(".rec-list") ||
        document.querySelector("#reco_list") ||
        null
      );
    }
    return null;
  }

  function getCardSlot(element, mode) {
    if (mode === "home") {
      return element.closest(".feed-card") || element.closest(".bili-feed-card");
    }
    if (mode === "video") {
      return element.closest(VIDEO_SLOT_SELECTOR);
    }
    return null;
  }

  function syncCardSlot(slot, mode) {
    const innerSelector =
      mode === "home" ? HOME_USELESS_INNER_SELECTOR : VIDEO_USELESS_INNER_SELECTOR;
    const isBlocked = slot.querySelector(innerSelector) !== null;
    const wasBlocked = slot.classList.contains(BLOCKED_CARD_CLASS);
    if (isBlocked !== wasBlocked) {
      slot.classList.toggle(BLOCKED_CARD_CLASS, isBlocked);
    }
  }

  function scanCards(scanRoot, mode) {
    if (!scanRoot || !mode) return;

    // 单卡片槽位 O(1) 快速路径：命中具体卡片后直接同步，不再对其子树执行 querySelectorAll
    if (scanRoot instanceof Element) {
      const closestSlot = getCardSlot(scanRoot, mode);
      if (closestSlot) {
        syncCardSlot(closestSlot, mode);
        return;
      }
    }

    if (typeof scanRoot.querySelectorAll !== "function") return;
    const slotSelector = mode === "home" ? HOME_SLOT_SELECTOR : VIDEO_SLOT_SELECTOR;
    const slots = scanRoot.querySelectorAll(slotSelector);
    for (let i = 0; i < slots.length; i++) {
      syncCardSlot(slots[i], mode);
    }
  }

  function ensureCardObserveRoot() {
    if (!cardObserver || !cardBlockerMode) return;
    const preferred = getPreferredCardObserveRoot(cardBlockerMode);
    if (preferred) {
      if (cardObserveRoot === preferred && !cardObserveBroad && cardObserveRoot.isConnected) {
        return;
      }
      try {
        cardObserver.disconnect();
        cardObserver.observe(preferred, CARD_OBSERVER_OPTIONS);
        cardObserveRoot = preferred;
        cardObserveBroad = false;
      } catch (_) {
        // Ignore observer bind errors
      }
      return;
    }

    const fallback = document.body || document.documentElement;
    if (!fallback || (cardObserveRoot === fallback && cardObserveBroad && cardObserveRoot.isConnected)) {
      return;
    }
    try {
      cardObserver.disconnect();
      // 容器尚未挂载时仅监听 childList，避免在整棵文档树上监听 class 属性变化造成滚动卡顿
      cardObserver.observe(fallback, BROAD_CARD_OBSERVER_OPTIONS);
      cardObserveRoot = fallback;
      cardObserveBroad = true;
    } catch (_) {
      // Ignore observer bind errors
    }
  }

  function deferCardFullScan() {
    if (cardFlushFrame) {
      window.cancelAnimationFrame(cardFlushFrame);
      cardFlushFrame = 0;
    }
    cardPendingRoots.clear();
    cardFullScanPending = true;
  }

  function flushCardPending() {
    cardFlushFrame = 0;
    if (!cardObserver || !cardBlockerMode) return;
    if (document.visibilityState === "hidden") {
      deferCardFullScan();
      return;
    }

    if (cardFullScanPending) {
      cardFullScanPending = false;
      scanCards(document, cardBlockerMode);
    } else {
      for (const node of cardPendingRoots) {
        if (node.isConnected) {
          scanCards(node, cardBlockerMode);
        }
      }
    }

    cardPendingRoots.clear();
    ensureCardObserveRoot();
  }

  function scheduleCardFlush() {
    if (cardFlushFrame) return;
    cardFlushFrame = window.requestAnimationFrame(flushCardPending);
  }

  function queueCardRoot(node) {
    if (cardFullScanPending || !node || !node.isConnected) return;
    if (cardPendingRoots.size >= MAX_PENDING_ROOTS) {
      cardPendingRoots.clear();
      cardFullScanPending = true;
      return;
    }
    cardPendingRoots.add(node);
  }

  function handleCardVisibilityChange() {
    if (document.visibilityState === "hidden") {
      deferCardFullScan();
    } else if (cardFullScanPending || cardPendingRoots.size > 0) {
      scheduleCardFlush();
    }
  }

  function stopCardBlocker() {
    if (cardObserver) {
      cardObserver.disconnect();
      cardObserver = null;
    }
    cardObserveRoot = null;
    cardObserveBroad = false;
    cardBlockerMode = "";
    document.removeEventListener("visibilitychange", handleCardVisibilityChange);
    if (cardFlushFrame) {
      window.cancelAnimationFrame(cardFlushFrame);
      cardFlushFrame = 0;
    }
    cardPendingRoots.clear();
    cardFullScanPending = false;

    document.querySelectorAll(`.${BLOCKED_CARD_CLASS}`).forEach((el) => {
      el.classList.remove(BLOCKED_CARD_CLASS);
    });
  }

  function startCardBlocker(mode) {
    if (typeof MutationObserver === "undefined") return;
    if (cardObserver && cardBlockerMode === mode) {
      ensureCardObserveRoot();
      return;
    }
    if (cardObserver) {
      stopCardBlocker();
    }

    cardBlockerMode = mode;
    scanCards(document, mode);

    cardObserver = new MutationObserver((mutations) => {
      if (document.visibilityState === "hidden") {
        deferCardFullScan();
        return;
      }

      for (const mutation of mutations) {
        if (mutation.type === "attributes") {
          const target = mutation.target;
          if (!(target instanceof Element)) continue;
          if (cardBlockerMode === "home") {
            if (target.classList.contains(HOME_VIDEO_CARD_CLASS)) {
              const slot = getCardSlot(target, "home");
              if (slot) queueCardRoot(slot);
            }
          } else {
            const slot = getCardSlot(target, "video");
            if (slot) queueCardRoot(slot);
          }
          continue;
        }

        // 严禁在容器直接移除骨架/加载项时把整个 cardObserveRoot 入队重扫（防止滚动时全页 200 张卡重查）
        if (
          mutation.removedNodes.length > 0 &&
          mutation.target instanceof Element &&
          mutation.target !== cardObserveRoot
        ) {
          const slot = getCardSlot(mutation.target, cardBlockerMode);
          if (slot) queueCardRoot(slot);
        }

        for (let i = 0; i < mutation.addedNodes.length; i++) {
          const node = mutation.addedNodes[i];
          if (node.nodeType === Node.ELEMENT_NODE) {
            queueCardRoot(node);
          }
        }
      }

      if (cardFullScanPending || cardPendingRoots.size > 0) {
        scheduleCardFlush();
      }
    });

    ensureCardObserveRoot();
    document.addEventListener("visibilitychange", handleCardVisibilityChange);
  }

  function syncUselessCardBlocker(pageType) {
    const active = settings.enabled !== false && settings.hideUseless !== false;
    if (active && (pageType === "home" || pageType === "video")) {
      startCardBlocker(pageType);
    } else {
      stopCardBlocker();
    }
  }

  function applySettingsToDom() {
    const active = settings.enabled !== false;
    const pageType = getPageType();

    if (pageType) {
      root.setAttribute("data-bili-hf-page", pageType);
    } else {
      root.removeAttribute("data-bili-hf-page");
    }

    root.setAttribute("data-bili-hf-hide-promo", active && settings.hidePromo ? "1" : "0");
    root.setAttribute("data-bili-hf-smart-fit", active ? "1" : "0");
    root.setAttribute("data-bili-hf-hide-download", active && settings.hideDownload ? "1" : "0");
    root.setAttribute(
      "data-bili-hf-hide-right-text",
      active && settings.hideRightText ? "1" : "0"
    );
    root.setAttribute(
      "data-bili-hf-hide-useless",
      active && settings.hideUseless !== false ? "1" : "0"
    );
    root.setAttribute(
      "data-bili-hf-hide-fixed-channel",
      active && settings.hideFixedChannel ? "1" : "0"
    );

    if (!active) {
      cancelRelaxTimer();
      setCompactLevel(0);
      removeGhostHeader();
      invalidateSlideDownSnapshot();
    }

    syncUselessCardBlocker(pageType);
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
      compactLevelCache.set(getCompactCacheKey(vw, true, isMini), 3);
      return;
    }
    const searchBar = bar.querySelector(".center-search-container .center-search__bar");
    if (!searchBar) return;
    const minSearchWidth = chosenLevel === 0 ? 220 : chosenLevel === 1 ? 145 : 100;
    if (searchBar.getBoundingClientRect().width >= minSearchWidth + 32) {
      compactLevelCache.set(getCompactCacheKey(vw, true, isMini), chosenLevel);
    }
  }

  function evaluateLayout() {
    evalRafId = 0;
    const forceFullProbe = pendingFullProbe;
    pendingFullProbe = false;

    const { header, bar } = getHeaderElements();
    if (!bar) return;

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
      compactLevelCache.set(cacheKey, prevLevel);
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

    compactLevelCache.set(cacheKey, currentCompactLevel);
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

  function bindHeaderObservers(header, bar) {
    if (headerAttrObserver) {
      headerAttrObserver.disconnect();
      headerAttrObserver = null;
    }
    if (entryObserver) {
      entryObserver.disconnect();
      entryObserver = null;
    }
    entryObserverBroad = false;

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

  function watchForHeaderMount() {
    const tryBind = () => {
      const { header, bar } = getHeaderElements();
      if (bar) {
        if (header !== boundHeader || bar !== boundBar) {
          bindHeaderObservers(header, bar);
        }
        markHeaderEntries(bar);
        scheduleEvaluate(true);
        return true;
      }
      return false;
    };

    if (tryBind()) return;

    const bodyObserver = new MutationObserver(() => {
      if (tryBind()) {
        // Keep watching lightly only if header isn't mounted yet; once mounted, disconnect.
        bodyObserver.disconnect();
      }
    });

    const startObserving = () => {
      if (!tryBind() && document.body) {
        bodyObserver.observe(document.body, {
          childList: true,
          subtree: true,
        });
      }
    };

    if (document.body) {
      startObserving();
    } else {
      document.addEventListener("DOMContentLoaded", startObserving, { once: true });
    }
  }

  // 1. 立即写入默认属性，防止首屏闪烁
  applySettingsToDom();

  // 2. 读取持久化配置
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      settings = { ...DEFAULT_SETTINGS, ...stored };
      clearCompactCache();
      invalidateSlideDownSnapshot();
      applySettingsToDom();
      scheduleEvaluate(true);
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "sync") return;
      let changed = false;
      for (const key of Object.keys(DEFAULT_SETTINGS)) {
        if (changes[key]) {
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
      const vw = document.documentElement.clientWidth;
      if (Math.abs(vw - lastObservedViewportWidth) < 1) return;
      lastObservedViewportWidth = vw;
      invalidateSlideDownSnapshot();
      scheduleEvaluate(true);
    },
    { passive: true }
  );
  window.addEventListener(
    "load",
    () => {
      clearCompactCache();
      scheduleEvaluate(true);
      if (cardBlockerMode) {
        cardFullScanPending = true;
        scheduleCardFlush();
      }
    },
    { passive: true }
  );
  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      () => {
        if (cardBlockerMode) {
          ensureCardObserveRoot();
          cardFullScanPending = true;
          scheduleCardFlush();
        }
      },
      { once: true }
    );
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready
      .then(() => {
        clearCompactCache();
        scheduleEvaluate(true);
      })
      .catch(() => {});
  }

  function handleRouteChange() {
    cancelRelaxTimer();
    removeGhostHeader();
    clearCompactCache();
    invalidateSlideDownSnapshot();
    boundHeader = null;
    boundBar = null;
    applySettingsToDom();
    if (cardBlockerMode) {
      ensureCardObserveRoot();
      cardFullScanPending = true;
      scheduleCardFlush();
    }
    scheduleEvaluate(true);
  }

  window.addEventListener("popstate", handleRouteChange);
  window.addEventListener("hashchange", handleRouteChange);
  if (
    typeof window.navigation !== "undefined" &&
    window.navigation &&
    typeof window.navigation.addEventListener === "function"
  ) {
    window.navigation.addEventListener("currententrychange", handleRouteChange);
  }

  watchForHeaderMount();
})();
