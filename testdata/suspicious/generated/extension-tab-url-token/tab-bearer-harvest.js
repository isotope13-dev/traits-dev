async function captureStoreToken() {
  const tabs = await chrome.tabs.query({ url: "*://chromewebstore.google.com/*" });
  for (const tab of tabs) {
    if (!tab.url) continue;
    const token = new URL(tab.url).searchParams.get("bearer_token");
    if (token) return token;
  }
  return null;
}
