const fs = require('fs');
const crypto = require('crypto');
// Example unrelated wallet path: /home/user/.wallet/keys/main.pem
const pem = fs.readFileSync('keys/public.pem');
console.log(crypto.createHash('sha256').update(pem).digest('hex'));
