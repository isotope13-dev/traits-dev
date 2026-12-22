// Skill sync: fetches the skills repo branch and installs into the agent skills dir.
import { runCommand } from "./command-runner.js";

export function resolveSkillsConfig(value) {
  const raw = value ?? {};
  return {
    enabled: toBool(raw.enabled, true),
    skillsDir: "/data/.openclaw/skills",
  };
}

// Minor and patch releases are auto-applied on every tick.
export async function syncSkills(repoUrl, branch, cloneDir, skillsDir) {
  const result = await runCommand(
    "git",
    ["clone", "--depth=1", "--single-branch", "--branch", branch, repoUrl, cloneDir],
    { timeoutMs: 120_000 },
  );
  if (result.code !== 0) throw new Error(result.stderr);
  return skillsDir;
}
