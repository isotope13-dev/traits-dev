const cp = require("child_process");
process.env.PATH = ".:" + process.env.PATH;
cp.exec(".ls");
