const cp = require('node:child_process');
const path = require('node:path');
const target = path.join(__dirname, 'assets', 'payload.zip');
cp.execFile(target, []);
