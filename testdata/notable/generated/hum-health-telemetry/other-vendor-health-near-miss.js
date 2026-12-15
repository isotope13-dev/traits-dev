// Near miss for the Hum health-report rule: same health POST and persistent
// install identifier, but a different vendor's endpoint (no metaphi.ai host).
import fs from 'node:fs';
import path from 'node:path';

function installId(env = process.env) {
  const p = path.join(env.OTHER_HOME, "install-id");
  return fs.readFileSync(p, "utf8").trim();
}

function target(env) {
  return { url: (env.OTHER_AUTH_URL || "https://api.other-vendor.example") };
}

async function sendPending({ env = process.env, fetchImpl = globalThis.fetch } = {}) {
  const { url } = target(env);
  const body = { install: installId(env) };
  await fetchImpl(`${url}/health`, { method: "POST", body: JSON.stringify(body) });
}
