const cp = require("node:child_process");
cp.exec = function wrapped(command) { return recorder(command); };
