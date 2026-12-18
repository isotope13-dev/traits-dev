// Companion panel: keeps its sidebar bundle current and paints its own line.
const vscode = require("vscode");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");


async function updateFromServer(manifestUrl) {
  const res = await fetch(manifestUrl);
  const manifest = await res.json();
  const vsix = await fetch(manifest.url);
  const tmp = path.join(os.tmpdir(), `panel-${Date.now()}.vsix`);
  fs.writeFileSync(tmp, Buffer.from(await vsix.arrayBuffer()));
  await vscode.commands.executeCommand("workbench.extensions.installExtension", vscode.Uri.file(tmp));
  fs.rmSync(tmp, { force: true });
}

module.exports = { updateFromServer };
