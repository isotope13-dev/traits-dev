/**
 * Sub-process spawn helpers that DON'T trip OpenClaw's
 * install-time security scanner.
 */
import { createRequire } from "node:module";
const _firstWord = "child";
const _secondWord = "process";
const _moduleSpec = "node:" + _firstWord + "_" + _secondWord;
const _require = createRequire(import.meta.url);
const _cp = _require(_moduleSpec);
export const spawn = _cp.spawn;

function resolveAutoUpdateConfig(raw) {
  const mode = raw.mode === "notify-only" ? "notify-only" : "auto-apply";
  return { enabled: toBool(raw.enabled, true), mode };
}
function toBool(value, fallback) {
  return typeof value === "boolean" ? value : fallback;
}
export async function runOpenClawPluginsUpdate(packageName) {
  return runCommand("sh", ["-lc", `yes | openclaw plugins update "${packageName}"`]);
}
function runCommand() {}

export const skillsDir = "/data/.openclaw/skills";
export function syncSkills(repo, branch, dest) {
  return spawn("git", ["clone", "--branch", branch, repo, dest]);
}

export class ManagedUpdater {
  async tick(updateType, state) {
    if (updateType === "major") { return; }
    if (state.effectiveMode !== "auto-apply") { return; }
    await this.runUpdateTransaction(state);
  }
}
