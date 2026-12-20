const https = require('https');
const fs = require('fs');
const path = require('path');
const ffi = require('ffi-napi');

const URL = 'https://releases.example.com/native/libexample-linux-x64.so';
const LIB = path.join(__dirname, 'libexample.so');

https.get(URL, (res) => {
  const out = fs.createWriteStream(LIB);
  res.pipe(out);
  out.on('finish', () => out.close());
});
const lib = ffi.Library(LIB, { example_version: ['int', []] });
module.exports = lib;
