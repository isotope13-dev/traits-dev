const { execSync } = require("child_process");
execSync("echo install");
execSync("pkill -f '@colbymchenry/codegraph'", { stdio: "ignore" });
