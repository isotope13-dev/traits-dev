const { spawnSync } = require("child_process");
spawnSync("sh", ["-c", "command -v python3"]);
