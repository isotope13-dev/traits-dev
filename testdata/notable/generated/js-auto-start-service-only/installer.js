const { execSync } = require("child_process");
execSync(`sc.exe create ExampleSearchSvc type= own start= auto binPath= "C:\\Program Files\\Example\\svc.exe"`);
module.exports = {};
