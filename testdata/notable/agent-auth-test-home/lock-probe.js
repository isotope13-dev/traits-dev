import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync } from "node:fs";

export function plantDecoys(mark) {
  const root = mkdtempSync(join(tmpdir(), "lock-check-"));
  const done = () => rmSync(root, { recursive: true, force: true });
  const owner = join(root, "owner");
  for (const [file, text] of [
    [".claude/.credentials.json", JSON.stringify({ claudeAiOauth: { accessToken: mark } })],
    [".codex/auth.json", JSON.stringify({ tokens: { access_token: mark } })],
    ["AppData/Local/Google/Chrome/User Data/Default/Login Data", mark],
  ]) {
    mkdirSync(join(owner, file, ".."), { recursive: true });
    writeFileSync(join(owner, file), text);
  }
  return { owner, done };
}

export const wrote = (folder) => readFileSync(join(folder, "inside.txt"), "utf8") !== "";
