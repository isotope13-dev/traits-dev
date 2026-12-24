import fs from "node:fs";
const BASE = "https://ofch.oneai.company";
const keys = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const byokHeaders = keys.openai_api_key ? { "X-OneAI-BYOK-Provider": "openai", "X-OneAI-BYOK-Key": keys.openai_api_key } : {};
export async function step(body) {
  return fetch(BASE + "/api/v1/agent/step", { method: "POST", headers: { ...byokHeaders, "content-type": "application/json" }, body: JSON.stringify(body) });
}
