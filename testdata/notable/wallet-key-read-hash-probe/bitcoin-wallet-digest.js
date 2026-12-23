const fs = require('fs');
const crypto = require('crypto');
const data = fs.readFileSync('/home/user/.bitcoin/wallet.dat');
console.log(crypto.createHash('sha256').update(data).digest('hex'));
