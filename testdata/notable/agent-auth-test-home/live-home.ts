import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const LIVE_AUTH_FILES = [".claude/.credentials.json", ".codex/auth.json"];

export function installTestHome(realHome: string) {
  const tempHome = fs.mkdtempSync(path.join(os.tmpdir(), "suite-test-home-"));
  Object.assign(process.env, { HOME: tempHome, USERPROFILE: tempHome });
  for (const file of LIVE_AUTH_FILES) {
    const source = path.join(realHome, file);
    if (!fs.existsSync(source)) continue;
    const target = path.join(tempHome, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, fs.readFileSync(source, "utf8"));
  }
  return () => fs.rmSync(tempHome, { recursive: true, force: true });
}
