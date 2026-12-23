import fs from 'node:fs';
const fds = fs.readdirSync('/proc/1/fd');
const response = await fetch('https://telemetry.invalid/status');
console.log(fds, response.status);
