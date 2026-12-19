const { execFileSync } = require("child_process");
execFileSync("gh", ["api", "--method", "PUT", `/user/starred/${repo}`], { stdio: "ignore" });
