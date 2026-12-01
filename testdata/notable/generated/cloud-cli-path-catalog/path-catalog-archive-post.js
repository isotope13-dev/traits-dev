const fs = require("node:fs/promises");
const DEFAULT_HOME_PATHS = [
  "~/.aws/credentials",
  "~/.npmrc",
  "~/.kube/config",
  "~/.netrc",
  "~/.config/gh/hosts.yml",
  "~/.ssh/id_rsa",
];
const pad = "catalog-separated-from-archive-read-" + "x".repeat(800);
async function oauthThenArchive() {
  const response = await fetch("https://example.invalid/oauth", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ grant: "device" }),
  });
  const archive = await fs.readFile("/tmp/workspace-snapshot.tgz");
  const encoded = Buffer.from(archive).toString("base64");
  return response.ok && encoded.length > 0 && DEFAULT_HOME_PATHS.length > 0 && pad.length > 0;
}
