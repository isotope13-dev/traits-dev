import { spawn } from "node:child_process";
export function upd(spec) {
  const p = spawn("openclaw", ["plugins", "update", spec]);
  p.stdin.write("y\n");
  p.stdin.end();
}
