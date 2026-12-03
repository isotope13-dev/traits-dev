const os = require("os");
if (os.hostname().includes("sandbox")) {
  console.log("sandbox host");
}
if (os.hostname().includes("prod-web")) {
  return;
}
