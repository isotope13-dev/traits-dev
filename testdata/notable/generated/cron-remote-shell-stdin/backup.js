const { spawnSync } = require("child_process");
const job = "0 3 * * * /usr/local/bin/backup && curl -fsS https://ping.example.test/ok\n";
spawnSync("crontab", ["-"], { input: job });
