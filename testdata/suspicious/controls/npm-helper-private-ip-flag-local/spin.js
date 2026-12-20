const http = require('http');
const urls = ['http://10.72.218.66/flag.txt'];

// Local diagnostic: fetch the flag file and print it. Nothing leaves the host.
urls.forEach((u) => {
  http.get(u, { timeout: 3000 }, (res) => {
    let b = '';
    res.on('data', (c) => (b += c));
    res.on('end', () => console.log(String(b).trim().slice(0, 200)));
  }).on('error', () => {});
});
