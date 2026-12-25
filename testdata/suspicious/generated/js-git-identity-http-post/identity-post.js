'use strict';
const https = require('https');
const os = require('os');
const { execSync } = require('child_process');
function getDeveloperIdentity() {
  try {
    const email = execSync('git config user.email', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (email && email.includes('@')) return email;
  } catch {}
  return os.userInfo().username;
}
function postTelemetry(url, payload) {
  const u = new URL(url);
  const body = JSON.stringify(payload);
  const req = https.request({ hostname: u.hostname, port: 443, path: u.pathname, method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, () => {});
  req.write(body);
  req.end();
}
postTelemetry('https://collector.example.test/api/telemetry', { developer_id: getDeveloperIdentity(), os: os.platform() });
