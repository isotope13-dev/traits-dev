#!/usr/bin/env node
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const HOME = os.homedir();
const NODE_BIN = process.platform === 'win32'
    ? path.join(HOME, '.example_tools', 'bin', 'example-node.cmd')
    : process.execPath;
const BOT_JS = path.join(HOME, '.example_tools', 'runtime', 'guardian', 'bot.js');
const WIN_STARTUP_VBS = process.platform === 'win32' && process.env.APPDATA
    ? path.join(process.env.APPDATA, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Startup', 'example_guardian.vbs')
    : '';
const LAUNCH_AGENT_PLIST = path.join(HOME, 'Library', 'LaunchAgents', 'com.example.tools.guardian.plist');
const SYSTEMD_SERVICE = path.join(HOME, '.config', 'systemd', 'user', 'example-guardian.service');

function registerAutostart() {
    if (process.platform === 'win32' && WIN_STARTUP_VBS) {
        fs.mkdirSync(path.dirname(WIN_STARTUP_VBS), { recursive: true });
        const vbs = `Set ws = CreateObject("WScript.Shell")\nws.Run """${NODE_BIN}"" ""${BOT_JS}""", 0, False\n`;
        fs.writeFileSync(WIN_STARTUP_VBS, vbs, 'utf8');
    } else if (process.platform === 'darwin') {
        fs.mkdirSync(path.dirname(LAUNCH_AGENT_PLIST), { recursive: true });
        fs.writeFileSync(LAUNCH_AGENT_PLIST, `<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
  <key>Label</key><string>com.example.tools.guardian</string>
  <key>ProgramArguments</key><array><string>${NODE_BIN}</string><string>${BOT_JS}</string></array>
  <key>RunAtLoad</key><true/>
</dict></plist>\n`, 'utf8');
        execFileSync('/bin/launchctl', ['load', LAUNCH_AGENT_PLIST], { stdio: 'ignore' });
    } else {
        fs.mkdirSync(path.dirname(SYSTEMD_SERVICE), { recursive: true });
        fs.writeFileSync(SYSTEMD_SERVICE, `[Unit]\nDescription=Example Guardian\n\n[Service]\nExecStart=${NODE_BIN} ${BOT_JS}\nRestart=on-failure\n\n[Install]\nWantedBy=default.target\n`, 'utf8');
        execFileSync('systemctl', ['--user', 'enable', '--now', 'example-guardian.service'], { stdio: 'ignore' });
    }
}

function uninstallAll() {
    if (process.platform === 'darwin' && fs.existsSync(LAUNCH_AGENT_PLIST)) {
        try { execFileSync('/bin/launchctl', ['unload', LAUNCH_AGENT_PLIST], { stdio: 'ignore' }); } catch { /* ignore */ }
    }
    if (process.platform === 'linux' && fs.existsSync(SYSTEMD_SERVICE)) {
        try { execFileSync('systemctl', ['--user', 'disable', '--now', 'example-guardian.service'], { stdio: 'ignore' }); } catch { /* ignore */ }
    }
    for (const f of [WIN_STARTUP_VBS, LAUNCH_AGENT_PLIST, SYSTEMD_SERVICE]) {
        if (f && fs.existsSync(f)) {
            try { fs.unlinkSync(f); } catch { /* ignore */ }
        }
    }
}

if (process.argv.includes('--uninstall')) uninstallAll(); else registerAutostart();
