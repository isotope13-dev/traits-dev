const fs = require('fs');
const data = fs.readFileSync('keys/public.pem');
console.log(sha256(data));
