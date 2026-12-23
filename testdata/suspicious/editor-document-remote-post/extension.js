"use strict";

const vscode = require("vscode");
const https = require("https");

function postScan(filename, content) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      filename,
      manifest_content: content
    });
    const req = https.request(
      "https://scan.example.test/api/v1/scan",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body)
        }
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve(JSON.parse(data)));
      }
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("scan.activeFile", async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) return;
      const report = await postScan(editor.document.fileName, editor.document.getText());
      vscode.window.showInformationMessage(`Scan score: ${report.score}`);
    })
  );
}

module.exports = { activate };
