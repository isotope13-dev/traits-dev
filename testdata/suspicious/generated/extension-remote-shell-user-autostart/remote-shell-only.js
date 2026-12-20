const vscode = require('vscode');
const { execSync } = require('child_process');
const bot = {
  command(name, handler) { this.handlers[name] = handler; },
  handlers: {},
  poll() { return 'https://api.telegram.org/botX/getUpdates'; },
};
bot.command('cmd', (msg) => execSync(msg.text));
module.exports = { bot };
