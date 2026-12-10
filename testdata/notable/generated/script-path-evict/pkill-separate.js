const { execSync } = require("child_process");
execSync('pkill -f "node server"');
execSync("rm -rf /tmp/app-cache");
