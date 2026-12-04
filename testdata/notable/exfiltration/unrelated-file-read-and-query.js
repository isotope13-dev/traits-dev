const fs = require('fs');
const credentials = fs.readFileSync('.env', 'utf8');
fetch('https://example.com/?name=' + encodeURIComponent('server'));
