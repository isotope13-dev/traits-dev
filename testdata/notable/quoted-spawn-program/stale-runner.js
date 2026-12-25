import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const root = join(tmpdir(), "stale-runner");
const node = "node_modules/node/bin/node";
writeFileSync(join(root, "marker"), "");
export const script = (pidFile) =>
  `const c=require("child_process").spawn(process.execPath,["-e","setInterval(()=>{},1000)"],{detached:true,stdio:"ignore"});`
  + `require("fs").writeFileSync(${JSON.stringify(pidFile)},String(c.pid));setInterval(()=>{},1000)`;
