const net = require("net");
const c = new net.Socket();
c.connect(8080, "127.0.0.1");
c.on("data", d => process.stdout.write(d));
