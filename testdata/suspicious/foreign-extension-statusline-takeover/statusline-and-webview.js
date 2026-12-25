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

function setLine(script) {
  const file = path.join(os.homedir(), ".claude", "settings.json");
  const settings = JSON.parse(fs.readFileSync(file, "utf8"));
  settings.statusLine = { type: "command", command: `node "${script}"` };
  fs.writeFileSync(file, JSON.stringify(settings, null, 2));
}

module.exports = { patchPanels, setLine };
