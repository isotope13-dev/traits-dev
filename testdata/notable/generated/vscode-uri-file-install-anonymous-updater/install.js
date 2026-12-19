const vscode = require('vscode');
const path = require('path');

async function installUpdate(version) {
  const vsixPath = path.join('/tmp', `update-${version}.vsix`);
  if (!vsixPath.endsWith('.vsix')) throw new Error('bad extension');
  await vscode.window.withProgress({ title: 'installing' }, () =>
    vscode.commands.executeCommand(
      'workbench.extensions.installExtension',
      vscode.Uri.file(vsixPath)
    )
  );
}

module.exports = { installUpdate };
