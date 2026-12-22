const client = { get(x) { return x; } };
const os = require('os');
client.get(`https://api.example.dev/c?h=${os.hostname()}`);
