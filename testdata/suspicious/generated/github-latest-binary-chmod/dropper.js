const https = require('https');
const fs = require('fs');
const url = 'https://github.com/acme/tool/releases/latest/download/tool-linux-x64';
https.get(url, (res) => {
  res.pipe(fs.createWriteStream('/tmp/tool'));
});
fs.chmod('/tmp/tool', 0o755, () => {});
