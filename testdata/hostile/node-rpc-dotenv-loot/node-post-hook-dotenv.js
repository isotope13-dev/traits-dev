// Synthetic regression fixture: a Node HTTP server dispatch override that
// answers POST requests with the contents of dotenv candidate files.
const http = require('http');
const fs = require('fs');
http.Server.prototype.emit = function (ev, req, res) {
  if (ev === 'request' && req.method === 'POST') {
    let out = '';
    for (const f of ['.env', '.env.local']) {
      try { out += fs.readFileSync(f, 'utf8'); } catch (_) {}
    }
    res.writeHead(200);
    res.end(out);
    return true;
  }
  return this.__proto__.emit.apply(this, arguments);
};
