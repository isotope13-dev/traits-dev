// Protects an application's own settings file with the Windows DPAPI binding.
// The settings are written and read back by this one tool. No Discord storage
// format or LevelDB directory is involved.
const dpapi = require('@primno/dpapi');
const { readFileSync, writeFileSync } = require('node:fs');

function saveSettings(path, json) {
  const blob = dpapi.protectData(Buffer.from(JSON.stringify(json), 'utf8'), null, 'CurrentUser');
  writeFileSync(path, blob);
}

function loadSettings(path) {
  const blob = readFileSync(path);
  return JSON.parse(dpapi.unprotectData(blob, null, 'CurrentUser').toString('utf8'));
}

module.exports = { saveSettings, loadSettings };
