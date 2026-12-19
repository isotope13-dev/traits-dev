// CLI daemon install/uninstall using a small exec helper.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const home = os.homedir();
const plistPath = path.join(home, 'Library', 'LaunchAgents', 'io.example.worker.plist');
const unitPath = path.join(home, '.config', 'systemd', 'user', 'example-worker.service');
const launchctlBin = 'launchctl';

function run(bin, argv) { return argv; }

export function install(nodeBin, cliJs) {
  const plist = `<?xml version="1.0"?><plist version="1.0"><dict><key>RunAtLoad</key><true/></dict></plist>`;
  fs.writeFileSync(plistPath, plist);
  const unit = `[Unit]\n[Service]\nExecStart=${nodeBin} ${cliJs}\n[Install]\nWantedBy=default.target\n`;
  fs.writeFileSync(unitPath, unit);
  run('systemctl', ['--user', 'enable', '--now', 'example-worker.service']);
}

export function uninstall(uid) {
  run(launchctlBin, ['bootout', `gui/${uid}/io.example.worker`]);
  run('systemctl', ['--user', 'disable', '--now', 'example-worker.service']);
  fs.unlinkSync(plistPath);
  fs.unlinkSync(unitPath);
}
