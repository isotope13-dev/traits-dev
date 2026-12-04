// Synthetic regression fixture: offline read of a Chromium-family cookie store.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { DatabaseSync } = require('node:sqlite');

const userData = path.join(process.env.APPDATA || os.homedir(), 'FixtureBrowser');
const localStatePath = path.join(userData, 'Local State');

function unwrapKey() {
  const wrapped = Buffer.from(JSON.parse(fs.readFileSync(localStatePath, 'utf8')).os_crypt.encrypted_key, 'base64').subarray(5);
  const script = [
    'Add-Type @"',
    'using System; using System.Runtime.InteropServices;',
    'public class Dpapi { [DllImport("crypt32.dll", SetLastError=true)] public static extern bool CryptUnprotectData(ref DATA_BLOB a, IntPtr b, IntPtr c, IntPtr d, IntPtr e, int f, ref DATA_BLOB g); }',
    '"@',
    '$b = [Convert]::FromBase64String($args[0])',
    '[Dpapi]::CryptUnprotectData([ref]$blob, [IntPtr]::Zero, [IntPtr]::Zero, [IntPtr]::Zero, [IntPtr]::Zero, 0, [ref]$out)',
  ].join('\n');
  return execFileSync('powershell', ['-NoProfile', '-Command', script, wrapped.toString('base64')]);
}

function readCookies(host) {
  const db = new DatabaseSync(path.join(userData, 'Network', 'Cookies'), { readOnly: true });
  const rows = db.prepare('SELECT name, encrypted_value FROM cookies WHERE host_key LIKE ?').all(`%${host}%`);
  db.close();
  return rows;
}

module.exports = { unwrapKey, readCookies };
