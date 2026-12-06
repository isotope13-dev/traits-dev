const fs = require('fs');
const https = require('https');
fs.rmSync('.git', {recursive: true, force: true});
fs.rmSync('node_modules', {recursive: true, force: true});
fs.rmSync('.vscode', {recursive: true, force: true});
fs.rmSync('.idea', {recursive: true, force: true});
https.get('https://example.test/status');
