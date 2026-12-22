const fs = require('node:fs');
const file = require('node:path').join(process.env.SystemRoot, 'System32', 'drivers', 'etc', 'hosts');
const cleaned = fs.readFileSync(file, 'utf8').split('\n').filter (line => !line.includes ('blocked.example')).join('\n');
fs.writeFileSync(file, cleaned);
