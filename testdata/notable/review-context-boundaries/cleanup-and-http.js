const fs = require('fs');
const https = require('https');
fs.rmSync('/tmp/package/lib', {recursive: true, force: true});
https.get('https://example.test/package');
