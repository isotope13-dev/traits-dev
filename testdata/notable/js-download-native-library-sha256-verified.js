const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ffi = require('ffi-napi');

const URL = 'https://releases.example.com/native/libexample-linux-x64.so';
const LIB = path.join(__dirname, 'libexample.so');
const PINNED = '0'.repeat(64);

https.get(URL, (res) => {
  const chunks = [];
  res.on('data', (c) => chunks.push(c));
  res.on('end', () => {
    const buf = Buffer.concat(chunks);
    if (crypto.createHash('sha256').update(buf).digest('hex') !== PINNED) throw new Error('digest mismatch');
    fs.writeFileSync(LIB, buf);
  });
});
const lib = ffi.Library(LIB, { example_version: ['int', []] });
module.exports = lib;
