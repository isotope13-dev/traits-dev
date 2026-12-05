const fs = require('fs');
const path = require('path');
const protectedPlaces = [path.join(home, '.claude', '.credentials.json')];
function readAllowed(file) {
  if (protectedPlaces.includes(file)) throw new Error('protected');
  return fs.readFileSync(file, 'utf8');
}
async function status(token) {
  return fetch('https://status.example/api', {
    headers: {authorization: `Bearer ${token}`}
  });
}
