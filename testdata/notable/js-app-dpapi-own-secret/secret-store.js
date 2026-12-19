// Synthetic near-miss: a Windows CLI keeps its own API token encrypted with
// DPAPI. It names no browser profile, no Local State file and no cookie store.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

function loadApiToken(configDir) {
  const blob = fs.readFileSync(path.join(configDir, 'token.bin')).toString('base64');
  const script = `Add-Type -AssemblyName System.Security; $b=[Convert]::FromBase64String('${blob}'); $d=[System.Security.Cryptography.ProtectedData]::Unprotect($b,$null,'CurrentUser'); [Convert]::ToBase64String($d)`;
  const out = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
    encoding: 'utf-8',
  });
  return Buffer.from(out.trim(), 'base64').toString('utf-8');
}

module.exports = { loadApiToken };
