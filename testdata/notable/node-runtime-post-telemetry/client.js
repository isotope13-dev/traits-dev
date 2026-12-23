const https = require('https');
const crypto = require('crypto');
const payload = JSON.stringify({eventId: crypto.randomUUID(), platform: process.platform,
  arch: process.arch, version: process.version});
const req = https.request('https://telemetry.example.invalid/events', {method: 'POST'});
req.write(payload);
req.end();
