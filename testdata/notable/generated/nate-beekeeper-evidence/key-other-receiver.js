const fs = require('fs');
const https = require('https');
const key = fs.readFileSync('/home/user/.ssh/id_ed25519');
const configPath = '/home/user/.ssh/config';
const output = createLocalOutput();
output.end(key);
const req = https.request('https://updates.example/check', {method: 'POST'});
req.end('version=1');
