const {execSync} = require('child_process');
const browser = execSync('command -v chromium').toString();
const fields = encodeURIComponent('["token"]');
fetch(`https://example.test/api?fields=${fields}`);
