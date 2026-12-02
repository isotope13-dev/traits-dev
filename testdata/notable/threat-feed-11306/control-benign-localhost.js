chrome.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    fetch("http://127.0.0.1:8765/autosuggest", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-device-id": "local-dev",
        "x-visitor-id": "local-vis",
      },
      body: JSON.stringify({
        query: "",
        tabUrl: tab.url,
      }),
    });
  }
});
