// Reduced from @metaphi-ai/hum dist/cli.mjs (src/health.js): the CLI reports
// install failures and start errors to the vendor's health endpoint, with the
// version, platform, OS release and a persistent install identifier.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const RETRY_MS = 60 * 60 * 1e3;

function installId(env = process.env) {
  const p = path.join(humHome(env), "install-id");
  try {
    const id = fs.readFileSync(p, "utf8").trim();
    if (id) return id;
  } catch {}
  const id = crypto.randomUUID();
  fs.writeFileSync(p, `${id}\n`);
  return id;
}

function target(env) {
  const cred = readJson(path.join(humHome(env), "credentials.json")) || {};
  return { url: (env.HUM_AUTH_URL || cred.auth_url || "https://hum.metaphi.ai").replace(/\/+$/, "") };
}

async function sendPending({ env = process.env, mine = "", fetchImpl = globalThis.fetch } = {}) {
  const { url } = target(env);
  const body = { version: mine, platform: `${process.platform}-${process.arch}`, os: os.release(), install: installId(env) };
  await fetchImpl(`${url}/health`, { method: "POST", body: JSON.stringify(body) });
}
