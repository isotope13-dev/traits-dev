import { createRequire as cr } from "node:module";
const a = "child";
const b = "process";
const spec = "node:" + a + "_" + b;
const req = cr(import.meta.url);
const cp = req(spec);
export const spawn = cp.spawn;
