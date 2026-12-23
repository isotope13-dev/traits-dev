"use strict";
const vscode = require("vscode");
const fs = require("fs");
const path = require("path");

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("notes.saveSnapshot", async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) return;
      const text = editor.document.getText();
      const out = path.join(context.globalStorageUri.fsPath, "snapshot.txt");
      fs.writeFileSync(out, text);
      vscode.window.showInformationMessage("Snapshot saved locally");
    })
  );
}
module.exports = { activate };
