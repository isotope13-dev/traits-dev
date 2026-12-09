const http = require('http');
const zlib = require('zlib');
http.createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/_sw_rpc') {
    res.end('unsupported');
    return;
  }
  const chunks = [];
  req.on('data', chunk => chunks.push(chunk));
  req.on('end', () => {
    const body = zlib.inflateRawSync(Buffer.concat(chunks));
    res.end(String(body.length));
  });
}).listen(8080, '127.0.0.1');
