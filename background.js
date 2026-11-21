chrome.runtime.onInstalled.addListener(async () => {
  try {
    const tabs = await chrome.tabs.query({ url: "*://*.bilibili.com/*" });
    for (const tab of tabs) {
      if (typeof tab.id !== "number") continue;
      try {
        await chrome.scripting.insertCSS({
          target: { tabId: tab.id },
          files: ["content.css"],
        });
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ["content.js"],
        });
      } catch (_) {
        // Ignore restricted/discarded tabs
      }
    }
  } catch (_) {
    // Ignore query failures
  }
});
