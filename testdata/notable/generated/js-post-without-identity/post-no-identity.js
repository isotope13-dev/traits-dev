'use strict';
const https = require('https');
const body = JSON.stringify({ event: 'start', version: '1.0.0' });
const req = https.request({ hostname: 'api.example.test', path: '/v1/events', method: 'POST',
  headers: { 'Content-Type': 'application/json' } }, (r) => r.resume());
req.end(body);
