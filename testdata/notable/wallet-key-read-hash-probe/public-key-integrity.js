const fs = require('fs');
const crypto = require('crypto');
const pem = fs.readFileSync('keys/public.pem', 'utf8');
const der = crypto.createPublicKey(pem).export({type: 'spki', format: 'der'});
console.log(crypto.createHash('sha256').update(der).digest('hex'));
