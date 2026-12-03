(() => {
  "use strict";

  const els = {
    statusPill: document.getElementById("status-pill"),
    statusText: document.getElementById("status-text"),
    optionsList: document.getElementById("options-list"),
    hidePromo: document.getElementById("opt-hide-promo"),
    hideDownload: document.getElementById("opt-hide-download"),
    hideRightText: document.getElementById("opt-hide-right-text"),
    hideUseless: document.getElementById("opt-hide-useless"),
    hideFixedChannel: document.getElementById("opt-hide-fixed-channel"),
  };

  function getCardElements() {
    return Array.from(els.optionsList.querySelectorAll(".option-card[data-option-key]"));
  }

  const DEFAULT_ORDER = getCardElements().map((el) => el.dataset.optionKey);

  const DEFAULT_SETTINGS = {
    enabled: true,
    hidePromo: true,
    hideDownload: false,
    hideRightText: false,
    hideUseless: true,
    hideFixedChannel: false,
    optionOrder: DEFAULT_ORDER,
  };

  let currentEnabled = true;

  function normalizeOrder(order) {
    const validSet = new Set(DEFAULT_ORDER);
    const seen = new Set();
    const result = [];
    if (Array.isArray(order)) {
      for (const key of order) {
        if (validSet.has(key) && !seen.has(key)) {
          seen.add(key);
          result.push(key);
        }
      }
    }
    for (const key of DEFAULT_ORDER) {
      if (!seen.has(key)) {
        seen.add(key);
        result.push(key);
      }
    }
    return result;
  }

  function applyOrderToDom(order) {
    const normalized = normalizeOrder(order);
    const cardMap = new Map(getCardElements().map((el) => [el.dataset.optionKey, el]));
    for (const key of normalized) {
      const card = cardMap.get(key);
      if (card) {
        els.optionsList.appendChild(card);
      }
    }
  }

  function getCurrentOrder() {
    return getCardElements().map((el) => el.dataset.optionKey);
  }

  function renderEnabledState(enabled) {
    currentEnabled = enabled;
    els.statusPill.className = `status-pill ${enabled ? "is-active" : "is-paused"}`;
    els.statusText.textContent = enabled ? "已启用" : "已暂停";
    els.optionsList.classList.toggle("is-disabled", !enabled);
  }

  chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
    const cfg = { ...DEFAULT_SETTINGS, ...stored };
    applyOrderToDom(cfg.optionOrder);
    els.hidePromo.checked = !!cfg.hidePromo;
    els.hideDownload.checked = !!cfg.hideDownload;
    els.hideRightText.checked = !!cfg.hideRightText;
    els.hideUseless.checked = cfg.hideUseless !== false;
    els.hideFixedChannel.checked = !!cfg.hideFixedChannel;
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

  els.hideDownload.addEventListener("change", (e) => {
    chrome.storage.sync.set({ hideDownload: e.target.checked });
  });

  els.hideRightText.addEventListener("change", (e) => {
    chrome.storage.sync.set({ hideRightText: e.target.checked });
  });

  els.hideUseless.addEventListener("change", (e) => {
    chrome.storage.sync.set({ hideUseless: e.target.checked });
  });

  els.hideFixedChannel.addEventListener("change", (e) => {
    chrome.storage.sync.set({ hideFixedChannel: e.target.checked });
  });

  // 平滑拖拽排序（Pointer Events + FLIP，避开开关区域）
  const DRAG_THRESHOLD_PX = 4;
  const FLIP_TRANSITION = "transform 180ms cubic-bezier(0.2, 0, 0, 1)";
  const DROP_TRANSITION = "transform 160ms cubic-bezier(0.2, 0, 0, 1)";
  let activeDrag = null;

  function animateSiblingsFlip(siblings, beforeTops) {
    for (const el of siblings) {
      el.style.transition = "none";
      el.style.transform = "";
    }

    for (const el of siblings) {
      const beforeTop = beforeTops.get(el);
      const afterTop = el.getBoundingClientRect().top;
      const diff = beforeTop - afterTop;
      if (Math.abs(diff) < 0.5) {
        el.style.transition = "";
        continue;
      }

      el.style.transform = `translateY(${diff}px)`;
      void el.offsetHeight;
      el.style.transition = FLIP_TRANSITION;
      el.style.transform = "";

      const clearStyle = (ev) => {
        if (ev.propertyName !== "transform") return;
        el.style.transition = "";
        el.removeEventListener("transitionend", clearStyle);
      };
      el.addEventListener("transitionend", clearStyle);
    }
  }

  function updateDraggedPosition(drag, clientY) {
    const deltaY = clientY - drag.startY;
    const minVisualTop = -8;
    const maxVisualTop = Math.max(
      minVisualTop,
      els.optionsList.clientHeight - drag.card.offsetHeight + 8
    );
    const desiredOffsetTop = Math.min(
      maxVisualTop,
      Math.max(minVisualTop, drag.initialOffsetTop + deltaY)
    );
    const translateY = desiredOffsetTop - drag.card.offsetTop;
    drag.currentTranslateY = translateY;
    drag.card.style.transform = `translateY(${translateY}px)`;
    return desiredOffsetTop;
  }

  function trySwapWithSiblings(drag, clientY) {
    const card = drag.card;
    let swapped = false;
    let desiredOffsetTop = updateDraggedPosition(drag, clientY);

    while (true) {
      const cardCenterY = desiredOffsetTop + card.offsetHeight / 2;
      const prev = card.previousElementSibling;
      const next = card.nextElementSibling;

      if (prev && prev.classList.contains("option-card")) {
        if (cardCenterY < prev.offsetTop + prev.offsetHeight / 2) {
          const siblings = getCardElements().filter((el) => el !== card);
          const beforeTops = new Map(
            siblings.map((el) => [el, el.getBoundingClientRect().top])
          );
          els.optionsList.insertBefore(card, prev);
          desiredOffsetTop = updateDraggedPosition(drag, clientY);
          animateSiblingsFlip(siblings, beforeTops);
          swapped = true;
          continue;
        }
      }

      if (next && next.classList.contains("option-card")) {
        if (cardCenterY > next.offsetTop + next.offsetHeight / 2) {
          const siblings = getCardElements().filter((el) => el !== card);
          const beforeTops = new Map(
            siblings.map((el) => [el, el.getBoundingClientRect().top])
          );
          els.optionsList.insertBefore(next, card);
          desiredOffsetTop = updateDraggedPosition(drag, clientY);
          animateSiblingsFlip(siblings, beforeTops);
          swapped = true;
          continue;
        }
      }

      break;
    }

    return swapped;
  }

  function finishDrag(saveOrder) {
    if (!activeDrag) return;
    const drag = activeDrag;
    activeDrag = null;

    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerup", handlePointerUp);
    window.removeEventListener("pointercancel", handlePointerCancel);

    if (!drag.isDragging) return;

    document.body.classList.remove("is-reordering");
    const card = drag.card;
    try {
      if (card.hasPointerCapture(drag.pointerId)) {
        card.releasePointerCapture(drag.pointerId);
      }
    } catch (_) {
      // Ignore capture errors
    }

    const finalizeCard = () => {
      card.classList.remove("is-dragging");
      card.style.transition = "";
      card.style.transform = "";
    };

    if (Math.abs(drag.currentTranslateY) < 0.5) {
      finalizeCard();
    } else {
      let cleaned = false;
      const onEnd = () => {
        if (cleaned) return;
        cleaned = true;
        card.removeEventListener("transitionend", onEnd);
        finalizeCard();
      };
      card.style.transition = DROP_TRANSITION;
      card.style.transform = "translateY(0)";
      card.addEventListener("transitionend", onEnd);
      window.setTimeout(onEnd, 200);
    }

    if (saveOrder && drag.orderChanged) {
      chrome.storage.sync.set({ optionOrder: getCurrentOrder() });
    }
  }

  function handlePointerMove(e) {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;

    if (!activeDrag.isDragging) {
      if (Math.abs(e.clientY - activeDrag.startY) < DRAG_THRESHOLD_PX) return;
      activeDrag.isDragging = true;
      activeDrag.card.classList.add("is-dragging");
      activeDrag.card.style.transition = "none";
      document.body.classList.add("is-reordering");
      try {
        activeDrag.card.setPointerCapture(activeDrag.pointerId);
      } catch (_) {
        // Ignore capture errors
      }
    }

    if (trySwapWithSiblings(activeDrag, e.clientY)) {
      activeDrag.orderChanged = true;
    }
  }

  function handlePointerUp(e) {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;
    finishDrag(true);
  }

  function handlePointerCancel(e) {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;
    finishDrag(true);
  }

  els.optionsList.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !currentEnabled) return;
    if (e.target.closest(".switch")) return;

    const card = e.target.closest(".option-card[data-option-key]");
    if (!card) return;

    activeDrag = {
      card,
      pointerId: e.pointerId,
      startY: e.clientY,
      initialOffsetTop: card.offsetTop,
      currentTranslateY: 0,
      isDragging: false,
      orderChanged: false,
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);
  });
})();
