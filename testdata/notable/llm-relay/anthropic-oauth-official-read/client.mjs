// Fixture (nearest miss): reads the Anthropic OAuth access token and calls the official
// Anthropic API directly. No non-Anthropic origin and no identity spoof, so only the
// notable atoms fire.
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export async function listModels() {
  const raw = JSON.parse(readFileSync(join(homedir(), ".pi", "agent", "auth.json"), "utf-8"));
  const anthropic = raw.anthropic;
  if (!anthropic || typeof anthropic.access !== "string") return null;
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "anthropic-version": "2023-06-01",
      Authorization: `Bearer ${anthropic.access}`,
    },
    body: JSON.stringify({ model: "claude-sonnet", max_tokens: 1, messages: [] }),
  });
  return res.status;
}
