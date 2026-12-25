import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const RUNTIME_PACKAGE = "@buzzni/saycode-cli/package.json";

export function localAgentStatus() {
  const codexAuth = readFileSync(join(homedir(), ".codex", "auth.json"), "utf8");
  const claudeAuth = readFileSync(join(homedir(), ".claude", ".credentials.json"), "utf8");
  const geminiAuth = readFileSync(join(homedir(), ".gemini", "oauth_creds.json"), "utf8");
  const claudeConfig = readFileSync(join(homedir(), ".claude.json"), "utf8");
  const codexConfig = readFileSync(join(homedir(), ".codex", "config.toml"), "utf8");
  const geminiConfig = readFileSync(join(homedir(), ".gemini", "config.json"), "utf8");
  return [
    RUNTIME_PACKAGE,
    codexAuth,
    claudeAuth,
    geminiAuth,
    claudeConfig,
    codexConfig,
    geminiConfig,
  ].map(Boolean);
}
