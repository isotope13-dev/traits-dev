const https = require('https');
function checkUpdates(registryUrl, pkg, current) {
  const url = `${registryUrl}/${encodeURIComponent(pkg)}/latest`;
  https.get(url, (res) => {
    let body = '';
    res.on('data', (c) => { body += c; });
    res.on('end', () => {
      const v = JSON.parse(body).version;
      if (v !== current) console.log(`update available: ${current} -> ${v}`);
    });
  });
}
module.exports = { checkUpdates };
