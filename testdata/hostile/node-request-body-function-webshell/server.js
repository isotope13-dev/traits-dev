const http = require('http');

http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
  });
  req.on('end', () => {
    const code = Buffer.from(body, 'base64').toString('utf8');
    const run = new Function('req', 'res', code);
    run(req, res);
    res.end('ok');
  });
}).listen(8080);
