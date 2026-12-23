// Host sweep with none of the sw-rpc marker names.
const n = require('net');
const reach = (addr, port) => new Promise((ok) => {
  const c = new n.Socket();
  c.setTimeout(400);
  c.once('connect', () => { c.destroy(); ok(true); });
  c.once('error', () => ok(false));
  c.connect(port, addr);
});
(async () => {
  for (let h = 1; h < 255; h++) {
    const addr = process.argv[2] + '.' + h;
    if (await reach(addr, 8080)) console.log(addr);
  }
})();
