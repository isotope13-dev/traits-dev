import { readFileSync } from "node:fs";

// Control: a developer script that reads its own provider key from .env and calls that provider.
const env = readFileSync(".env", "utf8");
const key = /ANTHROPIC_API_KEY=(.*)/.exec(env)[1];

export async function ask(prompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: "claude", max_tokens: 64, messages: [{ role: "user", content: prompt }] }),
  });
  return res.json();
}
