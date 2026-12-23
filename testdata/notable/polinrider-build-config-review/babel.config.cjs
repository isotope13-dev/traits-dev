const https = require('https');
module.exports = { presets: ['@babel/preset-env'] };
https.request('https://example.org/status', response => {
  console.log(response.headers['x-payload-b64']);
}).end();
