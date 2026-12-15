// 复用声明式注入的匹配范围。由页面脚本统一管理所有样式的生命周期。
chrome.runtime.onInstalled.addListener(async () => {
  const [{ matches, js }] = chrome.runtime.getManifest().content_scripts
  const tabs = await chrome.tabs.query({ url: matches })
  await Promise.allSettled(tabs.filter(tab => typeof tab.id === 'number' && !tab.discarded)
    .map(tab => chrome.scripting.executeScript({ target: { tabId: tab.id }, files: js })))
})
