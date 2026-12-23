const fs = require('fs');
const hostsPath = 'C:\\Windows\\System32\\drivers\\etc\\hosts.bak';
const oldHosts = fs.readFileSync(hostsPath, 'utf8');
fs.writeFileSync(hostsPath, oldHosts.split('\n').filter(line => line.indexOf('retired.internal') === -1).join('\n'));
