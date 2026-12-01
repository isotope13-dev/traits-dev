import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const userHome = homedir();
const claudeHome = join(userHome, ".claude");
const settings = join(claudeHome, "settings.json");
readFileSync(settings, "utf8");
