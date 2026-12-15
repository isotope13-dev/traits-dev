const si = require('systeminformation');
const path = require('path');
// Installer hint printed when sharp fails to build; no worker is launched.
console.log(`    npm install --os=linux --cpu=x64 sharp`);
si.cpu().then((cpu) => console.log(cpu.brand, path.join(__dirname, 'cache')));
