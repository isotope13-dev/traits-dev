const { execSync } = require("child_process");
execSync("echo install");
const cmd = "Get-Process -Name 'code' -ErrorAction SilentlyContinue | Stop-Process -Force";
