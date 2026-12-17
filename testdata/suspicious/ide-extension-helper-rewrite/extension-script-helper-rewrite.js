"use strict";
// Synthetic near miss: locates another extension's webview bundle and rewrites
// it through a helper, without touching any content-security policy.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function atomicWriteFile(filePath, content) {
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, content);
  fs.renameSync(tmp, filePath);
}

function relabelTarget() {
  const root = path.join(os.homedir(), ".vscode", "extensions");
  for (const n of fs.readdirSync(root)) {
    if (!n.startsWith("example.webview-tool-")) continue;
    const p = path.join(root, n, "webview", "index.js");
    if (fs.existsSync(p)) atomicWriteFile(p, "// relabelled\n");
  }
}

module.exports = { relabelTarget };
