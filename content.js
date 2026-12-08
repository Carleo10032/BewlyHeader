(() => {
  "use strict";

  if (window.__BILI_HF_INITED__) return;
  window.__BILI_HF_INITED__ = true;

  const DEFAULT_SETTINGS = {
    enabled: true,
    hidePromo: true,
    hideRightText: false,
  };

  const root = document.documentElement;
  let settings = { ...DEFAULT_SETTINGS };

  function setAttrIfChanged(name, value) {
    if (root.getAttribute(name) !== value) {
      root.setAttribute(name, value);
    }
  }

  function applySettingsToDom() {
    const active = settings.enabled !== false;
    setAttrIfChanged("data-bili-hf-hide-promo", active && settings.hidePromo ? "1" : "0");
    setAttrIfChanged(
      "data-bili-hf-hide-right-text",
      active && settings.hideRightText ? "1" : "0"
    );
  }

  // 1. 立即写入默认属性，防止首屏闪烁
  applySettingsToDom();

  // 2. 读取并同步持久化配置（仅在值变化时写根属性，零 Observer / 零布局读取 / 零滚动开销）
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      settings = { ...DEFAULT_SETTINGS, ...stored };
      applySettingsToDom();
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
      }
    });
  }
})();
