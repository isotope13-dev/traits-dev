async function callNormalAction(baseUrl, actionId) {
  const res = await fetch(baseUrl + "/account", {
    method: "POST",
    headers: { "Next-Action": actionId, "Content-Type": "text/plain;charset=UTF-8" },
    body: '["profile"]'
  });
  return res.text();
}
