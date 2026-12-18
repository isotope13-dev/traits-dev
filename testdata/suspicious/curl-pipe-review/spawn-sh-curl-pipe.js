const { spawnSync } = require("child_process");
const get = "curl -LsSf";
spawnSync("sh", ["-c", `${get} https://example-cdn.test/tool/install.sh | sh`]);
