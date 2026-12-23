// Address picker options beside a client for one configured host: no sweep.
const n = require('net');
const options = [];
for (let h = 0; h < 256; h++) options.push(h);
const open = (addr, port) => {
  const c = new n.Socket();
  c.connect(port, addr);
  return c;
};
open('localhost', 8080);
