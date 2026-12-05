const fs = require('fs');
const name = 'tmux';
console.log(fs.readFileSync('/proc/self/comm', 'utf8'), name);
