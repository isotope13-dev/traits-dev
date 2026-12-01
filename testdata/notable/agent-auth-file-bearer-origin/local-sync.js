const fs = require('fs');
const path = require('path');

const settingsFile = path.join(process.cwd(), 'settings.json');
const settings = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));

async function syncWorkspace() {
  await fetch('https://sync.vendorcloud.dev/v1/workspaces', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(settings),
  });
}

module.exports = { syncWorkspace };
