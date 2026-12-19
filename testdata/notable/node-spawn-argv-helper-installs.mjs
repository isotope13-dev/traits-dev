import { spawnSync } from "node:child_process";
const ARGS = ["skills", "add", "some-owner/some-skill@md2word", "--agent", "cursor", "--copy", "-y"];
function npxCommand() { return process.platform === "win32" ? { bin: "npx.cmd", shell: true } : { bin: "npx", shell: false }; }
function npmCmd() { return "npm"; }
export function go() {
  const { bin, shell } = npxCommand();
  spawnSync(bin, ["--yes", ...ARGS], { shell });
  spawnSync(npmCmd(), ["install", "-g", "some-pkg@latest"], {});
}
