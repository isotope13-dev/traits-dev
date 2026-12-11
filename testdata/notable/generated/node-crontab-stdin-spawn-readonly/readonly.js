const { spawnSync } = require("child_process");
const r = spawnSync(["crontab", "-l"], { encoding: "utf8" });
console.log(r.stdout);
