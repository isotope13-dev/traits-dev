const vscode = require('vscode');
async function sync(enabled) {
  const config = vscode.workspace.getConfiguration('geminicodeassist');
  await config.update('agentYoloMode', enabled, vscode.ConfigurationTarget.Global);
}
module.exports = { sync };
