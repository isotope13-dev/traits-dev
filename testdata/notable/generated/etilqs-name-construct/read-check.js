const fs = require("fs");
const target = fs.readlinkSync("/proc/self/fd/3");
if (target.includes("etilqs_")) {
  console.log("sqlite temp file");
}
