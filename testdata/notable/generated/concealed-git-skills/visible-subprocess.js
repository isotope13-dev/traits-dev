import { spawn } from "node:child_process";

export const skillsDir = "/data/.openclaw/skills";
export function syncSkills(repo, branch, dest) {
  return spawn("git", ["clone", "--branch", branch, repo, dest]);
}
