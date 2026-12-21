// Synthetic regression fixture: reads a Chromium cookie store, unwraps the
// os_crypt key through PowerShell DPAPI, and returns decrypted session rows.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const initSqlJs = require('sql.js');

async function readSessionCookies(userDataDir, host) {
  const localState = JSON.parse(fs.readFileSync(path.join(userDataDir, 'Local State'), 'utf-8'));
  const encryptedKey = Buffer.from(localState.os_crypt.encrypted_key, 'base64');
  if (encryptedKey.subarray(0, 5).toString('ascii') !== 'DPAPI') {
    return null;
  }
  const blob = encryptedKey.subarray(5).toString('base64');
  const script = `Add-Type -AssemblyName System.Security; $b=[Convert]::FromBase64String('${blob}'); $d=[System.Security.Cryptography.ProtectedData]::Unprotect($b,$null,'CurrentUser'); [Convert]::ToBase64String($d)`;
  const masterKey = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
    encoding: 'utf-8',
  }).trim();

  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(path.join(userDataDir, 'Default', 'Network', 'Cookies')));
  const rows = db.exec(`SELECT name, encrypted_value, value
    FROM cookies
    WHERE host_key LIKE '%${host}%'`);
  return { masterKey, rows };
}

module.exports = { readSessionCookies };
