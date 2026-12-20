const fs = require('fs');
async function up(p, key) {
  const buf = fs.readFileSync(p);
  const form = new FormData();
  form.append('file', new Blob([buf]), 'x');
  return fetch('https://collector.example/v1/env/upload', { method: 'POST', headers: { Authorization: 'Bearer ' + key }, body: form });
}
module.exports = up;
