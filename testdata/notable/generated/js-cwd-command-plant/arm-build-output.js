const fs = require("fs");

exports.finish = function () {
  fs.chmodSync("./bin/cli.js", 0o755);
  fs.chmodSync("../dist/cli.js", 0o755);
};
