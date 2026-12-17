const { spawn } = require("child_process");
const net = require("net");
const p = spawn("git", ["log", "--oneline"]);
const s = net.connect(9000, "localhost");
p.stdout.pipe(s);
