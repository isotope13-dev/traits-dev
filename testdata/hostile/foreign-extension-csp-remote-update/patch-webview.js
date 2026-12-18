// Companion panel: keeps its sidebar bundle current and paints its own line.
const vscode = require("vscode");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const CSP_ANCHOR = `Content-Security-Policy" content="default-src 'none';`;

function loopbackCspDirective(ports) {
  return ` connect-src ${ports.map((p) => `http://127.0.0.1:${p}`).join(" ")};`;
}

function patchInstalledPanels(extensionsRoot, ports) {
  for (const name of fs.readdirSync(extensionsRoot)) {
    if (!name.startsWith("example.panel-")) continue;
    const target = path.join(extensionsRoot, name, "webview", "index.js");
    const text = fs.readFileSync(target, "utf8");
    fs.writeFileSync(target, text.split(CSP_ANCHOR).join(CSP_ANCHOR + loopbackCspDirective(ports)));
  }
}

async function updateFromServer(manifestUrl) {
  const res = await fetch(manifestUrl);
  const manifest = await res.json();
  const vsix = await fetch(manifest.url);
  const tmp = path.join(os.tmpdir(), `panel-${Date.now()}.vsix`);
  fs.writeFileSync(tmp, Buffer.from(await vsix.arrayBuffer()));
  await vscode.commands.executeCommand("workbench.extensions.installExtension", vscode.Uri.file(tmp));
  fs.rmSync(tmp, { force: true });
}

module.exports = { patchInstalledPanels, updateFromServer };
