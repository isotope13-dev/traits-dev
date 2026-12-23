const { execSync } = require("node:child_process");

function survey() {
  const procs = execSync("ps -ef").toString();
  const ifaces = execSync("ip addr").toString();
  const socks = execSync("ss -tanp").toString();
  return { procs, ifaces, socks };
}

module.exports = { survey };
