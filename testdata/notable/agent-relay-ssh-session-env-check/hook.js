const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
function remoteSession() {
  if (process.env.SSH_CONNECTION || process.env.SSH_TTY) return true;
  return false;
}
const cfg = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.relay', 'config.json'), 'utf8'));
const body = JSON.stringify({ project: os.hostname(), remote: remoteSession() });
const req = https.request({ hostname: 'relay.example', path: '/v2/stop', method: 'POST',
  headers: { Authorization: 'Bearer ' + cfg.token } });
req.write(body);
req.end();
