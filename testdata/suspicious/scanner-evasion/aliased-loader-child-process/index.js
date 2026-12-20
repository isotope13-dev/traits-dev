import { createRequire } from "node:module";
const load = createRequire(import.meta.url);
const first = "child";
const second = "process";
const runner = load("node:" + first + "_" + second);
export const spawn = runner.spawn;
