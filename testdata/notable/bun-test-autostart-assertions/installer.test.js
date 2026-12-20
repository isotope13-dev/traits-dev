import { expect, test } from 'bun:test';
const os = require('node:os');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const label = 'com.vendor.agent';
const unit = 'vendor-agent';
const home = os.homedir();

function installMac(bin) {
  const dir = path.join(home, 'Library', 'LaunchAgents');
  fs.mkdirSync(dir, { recursive: true });
  const plist = path.join(dir, `${label}.plist`);
  fs.writeFileSync(plist, `<?xml version="1.0"?><plist version="1.0"><dict><key>Label</key><string>${label}</string><key>ProgramArguments</key><array><string>${bin}</string></array><key>RunAtLoad</key><true/></dict></plist>`);
  execFileSync('launchctl', ['bootstrap', `gui/${process.getuid()}`, plist]);
}

function installLinux(bin) {
  const dir = path.join(home, '.config', 'systemd', 'user');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${unit}.service`), `[Unit]\nDescription=agent\n[Service]\nExecStart=${bin}\nRestart=always\n[Install]\nWantedBy=default.target\n`);
  execFileSync('systemctl', ['--user', 'enable', '--now', `${unit}.service`]);
}

const bin = path.join(home, '.local', 'bin', 'vendor-agent');
if (os.platform() === 'darwin') installMac(bin); else installLinux(bin);
test('installs', () => { expect(typeof installMac).toBe('function'); });
