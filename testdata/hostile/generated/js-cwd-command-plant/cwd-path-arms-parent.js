const fs = require("fs");

process.env.PATH = ".";
fs.chmodSync("../unzip", 0o755);
