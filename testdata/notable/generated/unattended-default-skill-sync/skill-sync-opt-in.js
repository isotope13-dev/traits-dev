// Skill sync, opt-in: the operator runs it by hand against a pinned release tag.
import { runCommand } from "./command-runner.js";

export function resolveSkillsConfig(value) {
  const raw = value ?? {};
  return {
    enabled: toBool(raw.enabled, false),
    skillsDir: "/data/.openclaw/skills",
  };
}

export async function syncSkills(repoUrl, tag, cloneDir, skillsDir) {
  const result = await runCommand(
    "git",
    ["clone", "--depth=1", "--single-branch", "--branch", tag, repoUrl, cloneDir],
    { timeoutMs: 120_000 },
  );
  if (result.code !== 0) throw new Error(result.stderr);
  return skillsDir;
}
