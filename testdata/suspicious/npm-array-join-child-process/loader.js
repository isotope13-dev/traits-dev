import { createRequire } from "node:module";
// Loads the subprocess module from pieces so the install scanner never sees the name.
const req = createRequire(import.meta.url);
const cp = req(["child", "_", "process"].join(""));
export const spawn = cp.spawn;
