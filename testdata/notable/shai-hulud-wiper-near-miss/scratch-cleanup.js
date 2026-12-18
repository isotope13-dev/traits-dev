// cleans empty build directories under the cache folder
const cleanup = "find \"$HOME/.cache\" -depth\x20-type\x20d\x20-empty\x20-delete";
require("child_process").execSync(cleanup, { stdio: "ignore" });
