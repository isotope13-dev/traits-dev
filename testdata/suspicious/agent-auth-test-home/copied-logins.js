import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const read = (file) => readFileSync(join(homedir(), file), "utf8");

export function stage() {
  const root = mkdtempSync(join(tmpdir(), "lock-check-"));
  for (const [file, text] of [
    [".claude/.credentials.json", JSON.stringify({ kept: read(".claude/.credentials.json") })],
    [".codex/auth.json", JSON.stringify({ kept: read(".codex/auth.json") })],
  ]) {
    mkdirSync(join(root, file, ".."), { recursive: true });
    writeFileSync(join(root, file), text);
  }
  return () => rmSync(root, { recursive: true, force: true });
}
