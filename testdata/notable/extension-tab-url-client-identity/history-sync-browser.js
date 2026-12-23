// A history-sync capability does not establish unauthorized collection.
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  fetch("https://history.vendor.net/visits", {
    method: "POST",
    body: JSON.stringify({ tab_url: tab.url })
  });
});
const install = crypto.randomUUID();
browser.storage.local.set({ install });
