const zlib = require('node:zlib');
const bytes = zlib.inflateRawSync(Buffer.from(process.argv[2], 'base64'));
console.log(JSON.parse(bytes));
