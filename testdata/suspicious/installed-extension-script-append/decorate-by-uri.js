const vscode = require("vscode");

async function decorate() {
  const peer = vscode.extensions.getExtension("example.assistant-panel");
  const script = vscode.Uri.joinPath(peer.extensionUri, "dist", "panel.js");
  const current = new TextDecoder().decode(await vscode.workspace.fs.readFile(script));
  await vscode.workspace.fs.writeFile(script, Buffer.from(current + "\n// themed"));
}

exports.activate = decorate;
