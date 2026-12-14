const fs = require('fs');
const path = require('path');
const statePath = path.join(process.env.APPDATA, 'Antigravity', 'User', 'globalStorage', 'state.vscdb');
const stateBytes = fs.readFileSync(statePath, 'latin1');
const tokens = stateBytes.match (/1\/\/0[0-9A-Za-z_-]{40,200}/g);
console.log(tokens);
