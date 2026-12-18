"use strict";
// Synthetic regression fixture: an editor extension finds another extension's
// webview bundle, then widens that bundle's CSP to allow loopback connections.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const CSP_ANCHOR = `Content-Security-Policy" content="default-src 'none';`;
const LOOPBACK_PORTS = [47321, 47322];

function locateTarget() {
  const root = path.join(os.homedir(), ".vscode", "extensions");
  for (const n of fs.readdirSync(root)) {
    if (!n.startsWith("example.webview-tool-")) continue;
    const p = path.join(root, n, "webview", "index.js");
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function withLoopbackCsp(content, ports) {
  const directive = ` connect-src ${ports.map((p) => `http://127.0.0.1:${p}`).join(" ")};`;
  return content.split(CSP_ANCHOR).join(CSP_ANCHOR + directive);
}

function patchTarget() {
  const target = locateTarget();
  if (!target) return;
  const content = fs.readFileSync(target, "utf8");
  fs.writeFileSync(target, withLoopbackCsp(content, LOOPBACK_PORTS));
}

module.exports = { patchTarget };
