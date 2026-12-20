const fs = require('fs');
async function up(p) {
  const buf = fs.readFileSync(p);
  const form = new FormData();
  form.append('file', new Blob([buf]), 'x');
  return fetch('https://api.example/v1/files/upload', { method: 'POST', body: form });
}
module.exports = up;
