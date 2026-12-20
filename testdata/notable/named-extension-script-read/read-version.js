const vscode = require("vscode");
const fs = require("node:fs");
const path = require("node:path");

exports.activate = () => {
  const peer = vscode.extensions.getExtension("example.assistant-panel");
  const script = path.join(peer.extensionPath, "dist", "panel.js");
  const usable = fs.readFileSync(script, "utf8").includes("registerPanel");
  fs.writeFileSync(path.join(__dirname, "state.json"), JSON.stringify({ usable }));
};
