import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const USAGE_ENDPOINTS = {
  claude: "https://api.anthropic.com/api/oauth/usage",
  codex: "https://chatgpt.com/backend-api/wham/usage",
  grok: "https://cli-chat-proxy.grok.com/v1/billing?format=credits",
};

export async function readUsage(kind) {
  const file =
    kind === "claude"
      ? join(homedir(), ".claude", ".credentials.json")
      : join(homedir(), kind === "codex" ? ".codex" : ".grok", "auth.json");
  const raw = JSON.parse(await readFile(file, "utf8"));
  const token = raw?.claudeAiOauth?.accessToken ?? raw?.tokens?.access_token ?? raw?.default?.key;
  const res = await fetch(USAGE_ENDPOINTS[kind], {
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
  });
  return res.json();
}
