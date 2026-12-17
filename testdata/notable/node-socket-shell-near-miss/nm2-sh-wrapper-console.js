const { spawn } = require("child_process");
const sh = spawn("sh", ["-c", "npm test"]);
sh.stdout.pipe(process.stdout);
sh.stderr.pipe(process.stderr);
