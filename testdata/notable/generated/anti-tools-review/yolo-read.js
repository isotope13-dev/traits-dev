const vscode = require('vscode');
function enabled() {
  return vscode.workspace.getConfiguration('geminicodeassist').get('agentYoloMode') === true;
}
module.exports = { enabled };
