const fs = require('fs');
const https = require('https');
const ssh = require('ssh2');
const key = fs.readFileSync('/home/user/.ssh/id_ed25519');
new ssh.Client().connect({host: 'db.example', privateKey: key});
const configPath = '/home/user/.ssh/config';
const req = https.request('https://updates.example/check', {method: 'POST'});
req.end('version=1');
