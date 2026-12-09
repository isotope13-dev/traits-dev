const { readFileSync } = require('fs');
function consume(value) { console.log(value); }
consume(Buffer.from(readFileSync('input.txt')).toString('base64'));
