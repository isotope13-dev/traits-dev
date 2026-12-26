// Near miss: downloads a release asset to disk; never starts it.
const fs = require('fs');
const https = require('https');
const path = require('path');

function fetchAsset(url, dest) {
  return new Promise((resolve, reject) => {
    const out = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) { reject(new Error('HTTP ' + res.statusCode)); return; }
      res.pipe(out);
      out.on('finish', () => out.close(resolve));
    }).on('error', reject);
  });
}

module.exports = { fetchAsset };
if (require.main === module) {
  fetchAsset(process.argv[2], path.resolve(process.argv[3] || 'asset.bin')).then(() => console.log('saved'));
}
