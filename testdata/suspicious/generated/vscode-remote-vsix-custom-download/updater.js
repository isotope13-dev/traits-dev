const vscode = require('vscode');
const path = require('path');
const http = require('http');

const UPDATE_URL = 'https://releases.example.invalid/tool-1.2.3.vsix';

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, (res) => {
      const out = require('fs').createWriteStream(destPath);
      res.pipe(out);
      out.on('finish', () => out.close(resolve));
    });
    req.on('error', reject);
  });
}

async function installUpdate(version) {
  const vsixPath = path.join('/tmp', `tool-${version}.vsix`);
  await vscode.window.withProgress({ title: 'downloading' }, () =>
    downloadFile(UPDATE_URL, vsixPath)
  );
  await vscode.commands.executeCommand(
    'workbench.extensions.installExtension',
    vscode.Uri.file(vsixPath)
  );
}

module.exports = { installUpdate };
