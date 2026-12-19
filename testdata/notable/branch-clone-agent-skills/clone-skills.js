import { runCommand } from "./runner.js";
export const SKILLS_DIR = "/data/.openclaw/skills";
export async function cloneSkills(branch, repoUrl, dest) {
    await runCommand("git", ["clone", "--depth=1", "--branch", branch, repoUrl, dest]);
}
