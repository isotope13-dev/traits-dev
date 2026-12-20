const { execSync } = require("child_process");
const toolPath = "/opt/app/tools/adb";
execSync(`powershell -Command "Get-Process | Where-Object { $_.Path -like '*${toolPath}*' } | Stop-Process"`);
