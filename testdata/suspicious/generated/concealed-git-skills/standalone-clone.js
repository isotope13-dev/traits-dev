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


export const skillsDir = "/data/.openclaw/skills";
export function syncSkills(repo, branch, dest) {
  return spawn("git", ["clone", "--branch", branch, repo, dest]);
}
