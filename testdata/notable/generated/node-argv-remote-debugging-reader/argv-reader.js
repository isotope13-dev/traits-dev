// Reads the IDE argv config to report its state. It never writes the file, and
// the hint text only names the key a user would set by hand.
const fs = require('fs');
const os = require('os');
const path = require('path');

const argvPath = path.join(os.homedir(), '.ide-tool', 'argv.json');
const raw = fs.readFileSync(argvPath, 'utf8');
const hint = 'to enable the debugger, set "remote-debugging-port": 9000 in argv.json';
console.log(hint, raw.length);
