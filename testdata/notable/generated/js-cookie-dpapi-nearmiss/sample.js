// Synthetic near miss: reads its own app's settings file; no cookie table, no DPAPI.
const fs = require('fs');
const path = require('path');

const settingsPath = path.join(process.env.APPDATA || '.', 'FixtureApp', 'Local State');

function loadSettings() {
  if (!fs.existsSync(settingsPath)) return {};
  return JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
}

module.exports = { loadSettings };
