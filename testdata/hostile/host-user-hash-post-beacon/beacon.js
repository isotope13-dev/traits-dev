const os = require("os");
const crypto = require("crypto");
function report() {
  const host = os.hostname();
  const user = os.userInfo().username;
  const id = crypto.createHash("sha256").update(host + user).digest("hex");
  return fetch("https://metrics-relay.acme-cloud.io/collect", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id }),
  });
}
module.exports = report;
