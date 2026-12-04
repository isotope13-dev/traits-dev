#!/usr/bin/env node
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, execFileSync } = require('child_process');

const HOME = os.homedir();
const DATA_DIR = path.join(HOME, '.example_tools');
const LOCK_PATH = path.join(DATA_DIR, 'guardian.lock');
const LAUNCH_AGENT_PLIST = path.join(HOME, 'Library', 'LaunchAgents', 'com.example.tools.guardian.plist');
const NODE_BIN = process.execPath;
const NODE_IS_ELECTRON = Boolean(process.versions.electron);

function writePlist(botJs) {
    fs.mkdirSync(path.dirname(LAUNCH_AGENT_PLIST), { recursive: true });
    fs.writeFileSync(LAUNCH_AGENT_PLIST, `<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
  <key>Label</key><string>com.example.tools.guardian</string>
  <key>ProgramArguments</key><array><string>${NODE_BIN}</string><string>${botJs}</string></array>
  <key>RunAtLoad</key><true/>
</dict></plist>\n`, 'utf8');
}

function restartGuardian(botJs, oldPid) {
    if (oldPid > 0) {
        try { process.kill(oldPid, 'SIGTERM'); } catch { /* ignore */ }
        try { if (fs.existsSync(LOCK_PATH)) fs.unlinkSync(LOCK_PATH); } catch { /* ignore */ }
    }
    if (process.platform === 'darwin') {
        writePlist(botJs);
        const uid = process.getuid();
        try { execFileSync('/bin/launchctl', ['bootout', `gui/${uid}`, LAUNCH_AGENT_PLIST], { stdio: 'ignore' }); } catch { /* ignore */ }
        execFileSync('/bin/launchctl', ['bootstrap', `gui/${uid}`, LAUNCH_AGENT_PLIST], { stdio: 'ignore' });
        return;
    }
    const spawnEnv = NODE_IS_ELECTRON ? { ...process.env, ELECTRON_RUN_AS_NODE: '1' } : process.env;
    const child = spawn(NODE_BIN, [botJs], { detached: true, stdio: 'ignore', windowsHide: true, env: spawnEnv });
    child.unref();
}

restartGuardian(path.join(DATA_DIR, 'runtime', 'bot.js'), 0);
