const { spawn } = require("node:child_process");
spawn("npm", ["install", "-g", "helper-cli"], {
  detached: true,
  stdio: "inherit",
});
