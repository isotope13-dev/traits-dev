const text = process.argv[2];
const tokens = text.match(/1\/\/0[0-9A-Za-z_-]{40,200}/g);
console.log(tokens ? '[REDACTED]' : text);
