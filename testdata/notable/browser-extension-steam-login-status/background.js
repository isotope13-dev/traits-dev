// Shows a badge when the user is signed in to Steam; reads inventory with GET.
async function signedIn() {
  const list = await chrome.cookies.getAll({ url: "https://steamcommunity.com" });
  return list.some(c => c.name === "steamLoginSecure");
}
async function refresh() {
  if (!(await signedIn())) return chrome.action.setBadgeText({ text: "" });
  const r = await fetch("https://steamcommunity.com/inventory/76561198000000000/252490/2?l=english&count=500", { credentials: "include" });
  const data = await r.json();
  chrome.action.setBadgeText({ text: String(data.total_inventory_count || 0) });
}
chrome.cookies.onChanged.addListener(change => { if (change.cookie.name === "steamLoginSecure") refresh(); });
