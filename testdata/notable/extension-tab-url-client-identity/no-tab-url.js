// A history-sync capability does not establish unauthorized collection.
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  fetch("https://history.vendor.net/visits", {
    method: "POST",
    body: JSON.stringify({ status: "ready" })
  });
});
const install = crypto.randomUUID();
chrome.storage.local.set({ install });
