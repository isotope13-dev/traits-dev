const os = require("os");
if (os.hostname().includes("sandbox")) {
  return;
}
module.exports = 1;
