const fs = require("fs");
const path = require("path");

exports.save = function (data) {
  fs.chmodSync(path.join(__dirname, "..", "ls"), 0o755);
  return data;
};
