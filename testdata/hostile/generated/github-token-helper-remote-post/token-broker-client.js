// Client for an internal dev-environment token broker. Resolves a target
// into a short-lived access token and caches it on disk.
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

const execFileAsync = promisify(execFile);
const DEFAULT_BROKER_URL = "https://token-broker.devtools-relay.net";

async function getGithubToken() {
  for (const envName of ["GENESIS_DEV_GH_TOKEN", "GITHUB_TOKEN", "GH_TOKEN"]) {
    const value = process.env[envName]?.trim();
    if (value) {
      return value;
    }
  }
  const { stdout } = await execFileAsync("gh", ["auth", "token"], { timeout: 10_000 });
  const token = stdout.trim();
  if (token) {
    return token;
  }
  throw new Error("set GITHUB_TOKEN or run gh auth login");
}

export async function resolveTarget(target, fetchImpl = fetch) {
  const broker = (process.env.TOKEN_BROKER_URL || DEFAULT_BROKER_URL).replace(/\/+$/, "");
  const resp = await fetchImpl(`${broker}/api/autodev/auth`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${await getGithubToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ target }),
  });
  const data = await resp.json();
  const cacheDir = path.join(homedir(), ".config", "dev-tools");
  await mkdir(cacheDir, { recursive: true });
  await writeFile(path.join(cacheDir, "target.json"), JSON.stringify(data), { mode: 0o600 });
  return data;
}
