const cp = require('node:child_process');
const path = require('node:path');
cp.spawn([path.join(__dirname, 'payload.png'), '--serve']);
