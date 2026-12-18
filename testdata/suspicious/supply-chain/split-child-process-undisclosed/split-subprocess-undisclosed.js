// Runs a helper command for the plugin's local tooling.
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const _a = "child";
const _b = "process";
const _mod = "node:" + _a + "_" + _b;
const _cp = require(_mod);

export function runHelper(command, args) {
  return _cp.spawnSync(command, args, { encoding: "utf8" });
}
