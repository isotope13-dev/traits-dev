import { spawnSync } from "node:child_process";

export function reap(uid, gid) {
  spawnSync("sh", ["-c", "kill -9 -1 2>/dev/null; true"], { uid, gid, cwd: "/" });
}
