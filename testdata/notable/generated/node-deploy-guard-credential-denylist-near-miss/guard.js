// Command guard for a VS Code relay helper. The deny list names credential
// paths as regex text only; it never reads them. The relay deploy checks the
// Cloudflare CLI login (wrangler whoami), reads its worker script, runs a
// Durable Object migration (new_sqlite_classes), and reports status over
// HTTPS. No credential store or host survey is read or sent.
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

const CREDENTIAL_WARNING = /\.ssh\b|\bid_(rsa|ed25519)\b|\.npmrc\b|\.netrc\b|\.git-credentials|Login Data/i;

function warnIfCredentialTouch(command) {
  return CREDENTIAL_WARNING.test(command) ? "it touches credentials or personal data" : "";
}

const migration = {
  script: "relay/worker.js",
  migrations: [{ tag: "v2", new_sqlite_classes: ["Room"] }]
};

async function readWorkerScript(dir) {
  return readFile(join(dir, "relay", "worker.js"), "utf8");
}

async function cloudflareLogin(exec, wrangler) {
  const out = await exec([...wrangler, "whoami", "--json"], { quiet: true, timeoutMs: 30000 });
  return JSON.parse(out.stdout);
}

async function reportStatus(url, state) {
  await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ state, migration })
  });
}

module.exports = { warnIfCredentialTouch, readWorkerScript, cloudflareLogin, reportStatus };
