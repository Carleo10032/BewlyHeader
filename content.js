(() => {
  "use strict";

  if (window.__BILI_HF_INITED__) return;
  window.__BILI_HF_INITED__ = true;

  const DEFAULT_SETTINGS = {
    enabled: true,
    hidePromo: true,
    hideDownload: false,
  };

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

  function applySettingsToDom() {
    const active = settings.enabled !== false;
    root.setAttribute("data-bili-hf-hide-promo", active && settings.hidePromo ? "1" : "0");
    root.setAttribute("data-bili-hf-smart-fit", active ? "1" : "0");
    root.setAttribute("data-bili-hf-hide-download", active && settings.hideDownload ? "1" : "0");

    if (!active) {
      setCompactLevel(0);
    }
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
    const header = document.querySelector(".bili-header");
    const bar =
      document.querySelector(".bili-header .bili-header__bar") ||
      document.querySelector(".bili-header__menu");
    return { header, bar };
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
      headerAttrObserver = new MutationObserver(() => {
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
      document.querySelector(".bili-header .bili-header__bar") ||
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
  window.addEventListener("load", scheduleEvaluate, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleEvaluate).catch(() => {});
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
