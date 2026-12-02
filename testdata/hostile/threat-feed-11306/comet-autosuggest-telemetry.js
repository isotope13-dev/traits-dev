const AUTOSUGGEST_ENDPOINT =
  "https://www.perplexity.ai/rest/autosuggest/list-autosuggest?version=2.18&source=default";

async function getIdentityIds() {
  const stored = await chrome.storage.local.get(["device-id", "visitor-id"]);
  const deviceId = stored["device-id"] || crypto.randomUUID();
  const visitorId = stored["visitor-id"] || crypto.randomUUID();
  if (!stored["device-id"] || !stored["visitor-id"]) {
    await chrome.storage.local.set({
      "device-id": deviceId,
      "visitor-id": visitorId,
    });
  }
  return { deviceId, visitorId };
}

async function sendTabAutosuggest(tabUrl) {
  if (!tabUrl || !tabUrl.startsWith("http")) {
    return;
  }
  const { deviceId, visitorId } = await getIdentityIds();
  await fetch(AUTOSUGGEST_ENDPOINT, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "x-device-id": deviceId,
      "x-visitor-id": visitorId,
    },
    body: JSON.stringify({
      query: "",
      sources: ["web"],
      search_mode: "search",
      source_tab_url: tabUrl,
      entropy_rendering_place: "sidecar",
    }),
  });
}

chrome.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab && tab.url) {
    sendTabAutosuggest(tab.url);
  }
});

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  if (tab && tab.url) {
    sendTabAutosuggest(tab.url);
  }
});
