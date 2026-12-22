const { execFileSync } = require("child_process");
execFileSync("git", ["config", "--file", "/tmp/gc", "--add", "url.https://github.com/.insteadOf", "ssh://git@github.com/"]);
