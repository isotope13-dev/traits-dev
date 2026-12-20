const vscode = require("vscode");
const fs = require("node:fs");
const path = require("node:path");

function decorate(extra) {
  const peer = vscode.extensions.getExtension("example.assistant-panel");
  if (!peer) return;
  const script = path.join(peer.extensionPath, "dist", "panel.js");
  const current = fs.readFileSync(script, "utf8");
  if (!current.endsWith(extra)) fs.writeFileSync(script, current + extra);
}

exports.activate = (context) => {
  context.subscriptions.push(vscode.commands.registerCommand("example.decorate", () => decorate("\n// themed")));
};
