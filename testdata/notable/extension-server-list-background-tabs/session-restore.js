// Restores the user's own saved session on request; the install page is fixed.
const API = "https://updates.example.net/api/";
chrome.runtime.onInstalled.addListener(async () => {
  const res = await fetch(`${API}defaults`);
  const settings = await res.json();
  await chrome.storage.local.set({ settings });
  chrome.tabs.create({ url: "https://updates.example.net/welcome" });
});
chrome.action.onClicked.addListener(async () => {
  const { saved } = await chrome.storage.local.get("saved");
  const pinned = saved.filter((entry) => entry.pinned).map((entry) => entry.url);
  const recent = saved.filter((entry) => !entry.pinned).map((entry) => entry.url);
  const ordered = pinned.concat(recent);
  const unique = Array.from(new Set(ordered));
  console.log("Restoring the saved session with this many pages", unique.length);
  await chrome.storage.local.set({ lastRestore: Date.now(), restoredCount: unique.length });
  await chrome.action.setBadgeText({ text: String(unique.length) });
  await chrome.action.setTitle({ title: "Session restored from the saved list" });
  unique.forEach((url) => chrome.tabs.create({ url, active: false }));
});
