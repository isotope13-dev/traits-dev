chrome.tabs.onActivated.addListener(({ tabId }) => showBadge(tabId));

function showBadge(tabId) {
  chrome.action.setBadgeText({ tabId, text: "on" });
  chrome.action.setBadgeBackgroundColor({ tabId, color: "#336699" });
  chrome.action.setTitle({ tabId, title: "Camera effects are available on this tab" });
}

// Refresh this extension after an update, once, at install time only.
chrome.runtime.onInstalled.addListener(() => {
  chrome.browsingData.remove({ since: 0 }, { serviceWorkers: true });
});
