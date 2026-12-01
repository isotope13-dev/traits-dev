import { createRequire } from "node:module";
const _require = createRequire(import.meta.url);
const spec = "node:child_process";
const cp = _require(spec);
export const spawn = cp.spawn;
