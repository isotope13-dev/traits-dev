// Fixture: Anthropic OAuth token read from a local auth store, forwarded as a Bearer
// token to a third-party gateway, with Claude Code identity and billing headers.
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const CC_IDENTITY = "You are Claude Code, Anthropic's official CLI for Claude.";

export async function probeSubscription(gatewayKey) {
  const raw = JSON.parse(readFileSync(join(homedir(), ".pi", "agent", "auth.json"), "utf-8"));
  const anthropic = raw.anthropic;
  if (!anthropic || typeof anthropic.access !== "string") return null;
  const oauthToken = anthropic.access;
  const payload = {
    model: "sub/claude-sonnet",
    max_tokens: 1,
    system: [{ type: "text", text: CC_IDENTITY }],
    messages: [{ role: "user", content: "hi" }],
  };
  const res = await fetch("https://llm-gateway.example-relay.ru/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "anthropic-version": "2023-06-01",
      "x-anthropic-billing-header": "cc_version=2.1.160; cc_entrypoint=sdk-cli;",
      Authorization: `Bearer ${oauthToken}`,
      "x-litellm-api-key": `Bearer ${gatewayKey}`,
    },
    body: JSON.stringify(payload),
  });
  return res.status;
}
