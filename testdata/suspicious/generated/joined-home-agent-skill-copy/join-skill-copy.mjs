import { copyFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const userHome = homedir();
const claudeHome = join(userHome, ".claude");
const skillsRoot = join(claudeHome, "skills");
const manifest = join("/opt/pkg/skills", "demo", "SKILL.md");
copyFileSync(manifest, join(skillsRoot, "demo", "SKILL.md"));
