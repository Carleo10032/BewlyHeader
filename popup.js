(() => {
  "use strict";

  const DEFAULT_SETTINGS = {
    enabled: true,
    hidePromo: true,
    hideRightText: false,
  };

  let currentEnabled = true;

  const els = {
    statusPill: document.getElementById("status-pill"),
    statusText: document.getElementById("status-text"),
    optionsList: document.getElementById("options-list"),
    hidePromo: document.getElementById("opt-hide-promo"),
    hideRightText: document.getElementById("opt-hide-right-text"),
  };

  function renderEnabledState(enabled) {
    currentEnabled = enabled;
    els.statusPill.className = `status-pill ${enabled ? "is-active" : "is-paused"}`;
    els.statusText.textContent = enabled ? "已启用" : "已暂停";
    els.optionsList.classList.toggle("is-disabled", !enabled);
  }

  chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
    const cfg = { ...DEFAULT_SETTINGS, ...stored };
    els.hidePromo.checked = !!cfg.hidePromo;
    els.hideRightText.checked = !!cfg.hideRightText;
    renderEnabledState(cfg.enabled !== false);
  });

  els.statusPill.addEventListener("click", () => {
    const next = !currentEnabled;
    renderEnabledState(next);
    chrome.storage.sync.set({ enabled: next });
  });

  els.hidePromo.addEventListener("change", (e) => {
    chrome.storage.sync.set({ hidePromo: e.target.checked });
  });

  els.hideRightText.addEventListener("change", (e) => {
    chrome.storage.sync.set({ hideRightText: e.target.checked });
  });
})();
