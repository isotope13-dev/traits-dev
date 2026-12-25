const API = "https://updates.example.net/api/";
chrome.runtime.onInstalled.addListener(async (details) => {
  const res = await fetch(`${API}links?type=${details.reason}`);
  const body = await res.json();
  if (Array.isArray(body.links)) {
    body.links.forEach((link) => {
      chrome.tabs.create({ active: false, url: link });
    });
  }
});
