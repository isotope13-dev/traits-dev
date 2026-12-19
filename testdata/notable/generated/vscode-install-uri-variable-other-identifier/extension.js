const vscode = require('vscode');
async function installLocal(context) {
  const bundledUri = vscode.Uri.file(context.asAbsolutePath('vendor/helper'));
  const selected = vscode.Uri.joinPath(bundledUri, '..', 'helper');
  await vscode.commands.executeCommand('workbench.extensions.installExtension', selected);
  return bundledUri;
}
module.exports = { activate: installLocal };
