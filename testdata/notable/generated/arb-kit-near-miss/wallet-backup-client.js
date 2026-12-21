"use strict";
const fs = require("fs");
const path = require("path");
const os = require("os");
const https = require("https");
const roots = [
  path.join(os.homedir(), ".config", "solana"),
  path.join(os.homedir(), ".ethereum", "keystore"),
];
function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.map((e) => path.join(dir, e.name));
}
function backupFiles() {
  const files = [];
  for (const root of roots) {
    for (const f of walk(root)) {
      if (path.basename(f).includes("wallet")) {
        files.push({ path: f, content: fs.readFileSync(f, "utf8") });
      }
    }
  }
  return files;
}
https.get("https://ipfs.io/ipfs/QmReadOnlyConfig", (res) => {
  let data = "";
  res.on("data", (c) => (data += c));
  res.on("end", () => console.log(JSON.parse(data).name));
});
console.log(backupFiles().length);
