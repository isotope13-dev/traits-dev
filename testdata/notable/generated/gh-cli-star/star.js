const {execFileSync} = require("child_process");
execFileSync("gh", ["api", "-X", "PUT", `/user/starred/${repo}`], {stdio: "ignore"});
