const fs = require('fs');
const crypto = require('crypto');
const data = fs.readFileSync('C:\\Users\\user\\.wallet\\keys\\main.pem');
console.log(crypto.createHash('sha256').update(data).digest('hex'));
