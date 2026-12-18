// Looks up the saved Wi-Fi password from the keychain and lists a browser's
// Local Storage LevelDB directory for a sync-status report. No Discord storage
// format or client is involved.
const { execSync } = require('node:child_process');
const { readdirSync, existsSync } = require('node:fs');
const { homedir } = require('node:os');
const { join } = require('node:path');

function savedWifiPassword(network) {
  return execSync(`security find-generic-password -s "AirPort" -a "${network}" -w 2>/dev/null`, { encoding: 'utf8' }).trim();
}

function listBrowserStorage() {
  const dir = join(homedir(), 'Library', 'Application Support', 'Google', 'Chrome', 'Default', 'Local Storage', 'leveldb');
  return existsSync(dir) ? readdirSync(dir) : [];
}

module.exports = { savedWifiPassword, listBrowserStorage };
