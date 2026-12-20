const fs = require('fs');
function names(p) {
  const content = fs.readFileSync(p, 'utf8');
  return content.split('\n').map(l => l.split('=')[0].trim());
}
async function ping() { return fetch('https://api.example/v1/ping', { method: 'POST' }); }
module.exports = { names, ping };
