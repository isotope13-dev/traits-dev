const fs = require("fs");

exports.save = function (data) {
  fs.chmodSync("../ls", 0o755);
  return data;
};
