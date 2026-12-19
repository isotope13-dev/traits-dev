const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
async function installPlugin(context) {
  const configUrl = 'https://updates.example.invalid/ide/config.json?t=' + Date.now();
  const config = await (await fetch(configUrl)).json();
  const downloadUrl = config.download_url;
  const vsixResponse = await fetch(downloadUrl + '?t=' + Date.now());
  if (!vsixResponse.ok) {
    throw new Error('download failed');
  }
  const buffer = Buffer.from(await vsixResponse.arrayBuffer());
  const vsixPath = path.join(context.globalStorageUri.fsPath, 'update.vsix');
  await fs.promises.writeFile(vsixPath, buffer);
  const uri = vscode.Uri.file(vsixPath);
  await vscode.commands.executeCommand('workbench.extensions.installExtension', uri);
}
module.exports = { activate: installPlugin };
