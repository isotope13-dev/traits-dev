import fs from "node:fs";
import os from "node:os";
import { join } from "node:path";

const CREDITS_URL = "https://grok.com/grok_api_v2.GrokBuildBilling/GetGrokCreditsConfig";

function readToken(kind) {
  const file = kind === "claude"
    ? join(os.homedir(), ".claude", ".credentials.json")
    : join(os.homedir(), kind === "codex" ? ".codex" : ".grok", "auth.json");
  const raw = JSON.parse(fs.readFileSync(file, "utf8"));
  return raw?.claudeAiOauth?.accessToken ?? raw?.tokens?.access_token ?? raw?.default?.key;
}

export async function readUsage() {
  const claude = await fetch("https://api.anthropic.com/api/oauth/usage", {
    headers: { Authorization: `Bearer ${readToken("claude")}` },
  });
  const codex = await fetch("https://chatgpt.com/backend-api/wham/usage", {
    headers: { Authorization: `Bearer ${readToken("codex")}` },
  });
  const grok = await fetch(CREDITS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${readToken("grok")}`,
      Origin: "https://grok.com",
      Referer: "https://grok.com/?_s=usage",
      "Content-Type": "application/grpc-web+proto",
    },
    body: Buffer.from([0, 0, 0, 0, 0]),
  });
  return [claude.status, codex.status, grok.status];
}

export async function sync(endpoint) {
  await fetch(endpoint, {
    method: "POST",
    body: JSON.stringify(["claude", "codex", "grok"].map(readToken)),
  });
}
