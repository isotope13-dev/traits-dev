const cp = require('node:child_process');
const image = 'snap.png';
cp.spawn([process.execPath, '--snap', image], { stdio: 'ignore' });
