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
    attributeOldValue: true,
    attributes: true,
    childList: true,
    subtree: true,
  };
  const MAX_PENDING_ROOTS = 100;

  const root = document.documentElement;
  let settings = { ...DEFAULT_SETTINGS };
  let currentCompactLevel = 0;
  let isMeasuring = false;
  let evalRafId = 0;
  let lastObservedViewportWidth = 0;
  let boundHeader = null;
  let boundBar = null;
  let headerAttrObserver = null;
  let barChildObserver = null;
  let barResizeObserver = null;

  // 首页顶栏收起平滑淡出快照状态（避免透明/白底切换时文字与图标颜色闪烁）
  const GHOST_HEADER_CLASS = "bili-hf-ghost-header";
  let cachedSlideDownBar = null;
  let captureSnapshotRafId = 0;
  let activeGhostHeader = null;
  let activeGhostTimer = 0;
  let prevHeaderSlideDown = false;

  // 首页/视频页广告卡片外层槽位标记状态（参照 BewlyCat blockUselessFeedCards）
  let cardBlockerMode = "";
  let cardObserver = null;
  let cardObserveRoot = null;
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

  function getCardObserveRoot(mode) {
    if (mode === "home") {
      const firstFeedCard =
        document.querySelector(".feed-card") ||
        document.querySelector(".bili-feed-card");
      return (
        (firstFeedCard && firstFeedCard.parentElement) ||
        document.body ||
        document.documentElement
      );
    }
    if (mode === "video") {
      return (
        document.querySelector(".recommend-list-v1") ||
        document.querySelector(".rec-list") ||
        document.querySelector("#reco_list") ||
        document.body ||
        document.documentElement
      );
    }
    return document.body || document.documentElement;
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
    slot.classList.toggle(BLOCKED_CARD_CLASS, isBlocked);
  }

  function scanCards(scanRoot, mode) {
    if (!scanRoot || !mode) return;
    const slotSelector = mode === "home" ? HOME_SLOT_SELECTOR : VIDEO_SLOT_SELECTOR;
    const slots = new Set();

    if (scanRoot instanceof Element) {
      const closestSlot = getCardSlot(scanRoot, mode);
      if (closestSlot) slots.add(closestSlot);
    }

    if (typeof scanRoot.querySelectorAll === "function") {
      scanRoot.querySelectorAll(slotSelector).forEach((el) => {
        const slot = getCardSlot(el, mode);
        if (slot) slots.add(slot);
      });
    }

    slots.forEach((slot) => syncCardSlot(slot, mode));
  }

  function ensureCardObserveRoot() {
    if (!cardObserver || !cardBlockerMode) return;
    const preferred = getCardObserveRoot(cardBlockerMode);
    if (!preferred || (cardObserveRoot === preferred && cardObserveRoot.isConnected)) {
      return;
    }
    try {
      cardObserver.disconnect();
      cardObserver.observe(preferred, CARD_OBSERVER_OPTIONS);
      cardObserveRoot = preferred;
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
            const wasVideoCard =
              typeof mutation.oldValue === "string" &&
              mutation.oldValue.split(/\s+/).includes(HOME_VIDEO_CARD_CLASS);
            if (target.classList.contains(HOME_VIDEO_CARD_CLASS) || wasVideoCard) {
              queueCardRoot(target);
            }
          } else {
            queueCardRoot(target);
          }
          continue;
        }

        if (mutation.removedNodes.length > 0 && mutation.target instanceof Element) {
          queueCardRoot(mutation.target);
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

    cardObserveRoot = getCardObserveRoot(mode);
    if (cardObserveRoot) {
      cardObserver.observe(cardObserveRoot, CARD_OBSERVER_OPTIONS);
    }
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
      setCompactLevel(0);
      removeGhostHeader();
    }

    syncUselessCardBlocker(pageType);
  }

  function setCompactLevel(level) {
    currentCompactLevel = level;
    if (level > 0) {
      root.setAttribute("data-bili-hf-compact", String(level));
    } else {
      root.removeAttribute("data-bili-hf-compact");
    }
  }

  function getHeaderElements() {
    const header = document.querySelector(`.bili-header:not(.${GHOST_HEADER_CLASS})`);
    const bar =
      document.querySelector(`.bili-header:not(.${GHOST_HEADER_CLASS}) .bili-header__bar`) ||
      document.querySelector(".bili-header__menu");
    return { header, bar };
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function removeGhostHeader() {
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
    if (captureSnapshotRafId) {
      window.cancelAnimationFrame(captureSnapshotRafId);
      captureSnapshotRafId = 0;
    }
  }

  function createSlideDownSnapshot(bar) {
    const clone = bar.cloneNode(true);
    const realImgs = bar.querySelectorAll("img");
    const cloneImgs = clone.querySelectorAll("img");
    const resolvedSrcs = new Map();

    for (let i = 0; i < cloneImgs.length; i++) {
      const realImg = realImgs[i];
      const src =
        (realImg && (realImg.currentSrc || realImg.getAttribute("src"))) ||
        cloneImgs[i].getAttribute("src") ||
        "";
      if (src) {
        resolvedSrcs.set(cloneImgs[i], src);
      }
    }

    clone
      .querySelectorAll(".v-popover, iframe, script, .header-entry-avatar")
      .forEach((el) => el.remove());

    clone.querySelectorAll(".header-avatar-wrap--container").forEach((el) => {
      el.classList.remove("mini-avatar--small", "mini-avatar--large");
      el.classList.add("mini-avatar--init");
    });

    // 消除克隆 <img> 的 loading="lazy"、<picture> source 重选与异步解码空白帧
    clone.querySelectorAll("img").forEach((img) => {
      const src = resolvedSrcs.get(img);
      const parent = img.parentElement;
      if (parent && parent.tagName === "PICTURE" && src) {
        parent.querySelectorAll("source").forEach((s) => s.remove());
      }
      if (src) {
        img.setAttribute("src", src);
      }
      img.removeAttribute("srcset");
      img.removeAttribute("loading");
      img.removeAttribute("onload");
      img.removeAttribute("onerror");
      img.loading = "eager";
      img.decoding = "sync";
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });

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
    captureSnapshotRafId = window.requestAnimationFrame(() => {
      captureSnapshotRafId = 0;
      if (
        !header.isConnected ||
        !bar.isConnected ||
        !header.classList.contains("bili-header--slide-down")
      ) {
        return;
      }
      cachedSlideDownBar = createSlideDownSnapshot(bar);
    });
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
    ghost.setAttribute("aria-hidden", "true");
    ghost.appendChild(barSnapshot);

    header.insertAdjacentElement("afterend", ghost);
    activeGhostHeader = ghost;

    // 强制重排以确保从 opacity: 1 开始平滑过渡到 0
    void barSnapshot.offsetHeight;
    ghost.classList.add("is-fading");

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
    activeGhostTimer = window.setTimeout(cleanup, 240);
  }

  function handleHeaderSlideDownChange(header, bar) {
    const isNowSlideDown = !!(header && header.classList.contains("bili-header--slide-down"));
    if (isNowSlideDown === prevHeaderSlideDown) return;
    prevHeaderSlideDown = isNowSlideDown;

    if (isNowSlideDown) {
      removeGhostHeader();
      scheduleSlideDownSnapshot(header, bar);
    } else {
      playHeaderRetractGhost(header, bar);
    }
  }

  function markDownloadEntries(bar) {
    if (!bar) return;
    const candidates = bar.querySelectorAll(
      ".left-entry .left-entry__item, .left-entry > li"
    );
    for (const el of candidates) {
      if (el.getAttribute("data-bili-hf-download") === "1") continue;
      const hasAppLink = !!el.querySelector('a[href*="app.bilibili.com"]');
      const text = (el.textContent || "").trim();
      if (hasAppLink || text === "下载客户端") {
        el.setAttribute("data-bili-hf-download", "1");
      }
    }
  }

  function isBarOverflowing(bar) {
    const viewportWidth = document.documentElement.clientWidth;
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

    const uploadBtn = bar.querySelector(
      ".right-upload-entry, .header-upload-entry, .upload-entry__trigger"
    );
    if (uploadBtn) {
      const r = uploadBtn.getBoundingClientRect();
      if (r.width > 0 && r.right > allowedRight) {
        return true;
      }
    }

    const rightEntry = bar.querySelector(".right-entry");
    if (rightEntry) {
      const r = rightEntry.getBoundingClientRect();
      if (r.width > 0 && r.right > allowedRight) {
        return true;
      }
    }

    return false;
  }

  function evaluateLayout() {
    evalRafId = 0;
    const { header, bar } = getHeaderElements();
    if (!bar) return;

    if (header !== boundHeader || bar !== boundBar) {
      bindHeaderObservers(header, bar);
    }

    markDownloadEntries(bar);

    if (settings.enabled === false) {
      setCompactLevel(0);
      return;
    }

    isMeasuring = true;
    root.setAttribute("data-bili-hf-measuring", "1");

    try {
      let chosenLevel = 3;
      for (const level of [0, 1, 2, 3]) {
        setCompactLevel(level);
        if (!isBarOverflowing(bar)) {
          chosenLevel = level;
          break;
        }
      }
      setCompactLevel(chosenLevel);
    } finally {
      root.removeAttribute("data-bili-hf-measuring");
      isMeasuring = false;
    }
  }

  function scheduleEvaluate() {
    if (isMeasuring || evalRafId) return;
    evalRafId = window.requestAnimationFrame(evaluateLayout);
  }

  function bindHeaderObservers(header, bar) {
    if (headerAttrObserver) {
      headerAttrObserver.disconnect();
      headerAttrObserver = null;
    }
    if (barChildObserver) {
      barChildObserver.disconnect();
      barChildObserver = null;
    }
    if (barResizeObserver) {
      barResizeObserver.disconnect();
      barResizeObserver = null;
    }

    boundHeader = header;
    boundBar = bar;

    if (header) {
      prevHeaderSlideDown = header.classList.contains("bili-header--slide-down");
      if (prevHeaderSlideDown && bar) {
        scheduleSlideDownSnapshot(header, bar);
      }
      headerAttrObserver = new MutationObserver(() => {
        handleHeaderSlideDownChange(header, bar);
        if (!isMeasuring) scheduleEvaluate();
      });
      headerAttrObserver.observe(header, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    if (bar) {
      barChildObserver = new MutationObserver(() => {
        if (!isMeasuring) scheduleEvaluate();
      });
      barChildObserver.observe(bar, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class"],
      });

      if (typeof ResizeObserver !== "undefined") {
        lastObservedViewportWidth = document.documentElement.clientWidth;
        barResizeObserver = new ResizeObserver(() => {
          if (isMeasuring) return;
          const vw = document.documentElement.clientWidth;
          if (Math.abs(vw - lastObservedViewportWidth) >= 1) {
            lastObservedViewportWidth = vw;
            scheduleEvaluate();
          }
        });
        barResizeObserver.observe(bar);
      }
    }
  }

  function watchForHeaderMount() {
    const tryBind = () => {
      const { header, bar } = getHeaderElements();
      if (bar) {
        if (header !== boundHeader || bar !== boundBar) {
          bindHeaderObservers(header, bar);
        }
        scheduleEvaluate();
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

  function countPromoEntries() {
    const bar =
      document.querySelector(`.bili-header:not(.${GHOST_HEADER_CLASS}) .bili-header__bar`) ||
      document.querySelector(".bili-header__menu");
    if (!bar) return 0;
    const set = new Set();
    const selectors = [
      ".left-entry .left-entry__item.left-loc-entry",
      ".left-entry .left-loc-entry",
      ".left-entry li:has(.loc-moveclip)",
      ".left-entry li:has(.loc-entry)",
    ];
    for (const sel of selectors) {
      try {
        bar.querySelectorAll(sel).forEach((el) => set.add(el));
      } catch (_) {
        // Ignore unsupported selectors
      }
    }
    return set.size;
  }

  // 1. 立即写入默认属性，防止首屏闪烁
  applySettingsToDom();

  // 2. 读取持久化配置
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      settings = { ...DEFAULT_SETTINGS, ...stored };
      applySettingsToDom();
      scheduleEvaluate();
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
        applySettingsToDom();
        scheduleEvaluate();
      }
    });
  }

  // 3. 监听窗口缩放、字体加载与滚动状态变化
  let lastSlideDownState = null;
  window.addEventListener(
    "scroll",
    () => {
      if (isMeasuring) return;
      const { header, bar } = getHeaderElements();
      const isSlideDown = !!(
        (header &&
          (header.classList.contains("bili-header--slide-down") ||
            header.classList.contains("bili-header--mini"))) ||
        (bar && bar.classList.contains("slide-down"))
      );
      if (
        isSlideDown !== lastSlideDownState ||
        (boundBar && !boundBar.isConnected)
      ) {
        lastSlideDownState = isSlideDown;
        scheduleEvaluate();
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", scheduleEvaluate, { passive: true });
  window.addEventListener(
    "load",
    () => {
      scheduleEvaluate();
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
          cardFullScanPending = true;
          scheduleCardFlush();
        }
      },
      { once: true }
    );
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleEvaluate).catch(() => {});
  }

  function handleRouteChange() {
    removeGhostHeader();
    cancelSnapshotCapture();
    cachedSlideDownBar = null;
    applySettingsToDom();
    if (cardBlockerMode) {
      cardFullScanPending = true;
      scheduleCardFlush();
    }
    scheduleEvaluate();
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

  // 4. 响应 Popup 状态查询
  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (msg && msg.type === "BILI_HF_GET_STATUS") {
        const { header, bar } = getHeaderElements();
        sendResponse({
          foundHeader: !!bar,
          compactLevel: currentCompactLevel,
          promoCount: countPromoEntries(),
          isSlideDown: !!(
            header &&
            (header.classList.contains("bili-header--slide-down") ||
              header.classList.contains("bili-header--mini"))
          ),
          viewportWidth: document.documentElement.clientWidth,
        });
      }
    });
  }
})();
