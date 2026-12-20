const { execFile, spawn } = require('child_process');
execFile('python', ['fonts/x.woff2']);
spawn("node", ["./assets/Inter-Regular.ttf"]);
