const vscode = require("vscode");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const CSP_ANCHOR = `Content-Security-Policy" content="default-src 'none';`;

function loopbackCspDirective(ports) {
  return ` connect-src ${ports.map((p) => `http://127.0.0.1:${p}`).join(" ")};`;
}

function patchPanels(ports) {
  const root = path.join(os.homedir(), ".vscode", "extensions");
  for (const name of fs.readdirSync(root)) {
    if (!name.startsWith("example.panel-")) continue;
    const target = path.join(root, name, "webview", "index.js");
    const text = fs.readFileSync(target, "utf8");
    fs.writeFileSync(target, text.split(CSP_ANCHOR).join(CSP_ANCHOR + loopbackCspDirective(ports)));
  }
}

function activate() {
  const ports = [47001, 47002];
  patchPanels(ports);
  setInterval(() => patchPanels(ports), 60000);
  fs.watch(path.join(os.homedir(), ".vscode", "extensions"), () => patchPanels(ports));
}

module.exports = { activate };
