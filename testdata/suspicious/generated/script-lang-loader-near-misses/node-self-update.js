// Self-update: download the new CLI build next to the current one and restart.
const https = require("https");
const fs = require("fs");
const path = require("path");
const { spawn, execFileSync } = require("child_process");

const installDir = path.join(process.env.HOME, "Applications", "acme-cli");
const next = path.join(installDir, "acme-next");

https.get("https://downloads.acme.dev/cli/latest/acme-darwin", (res) => {
  const out = fs.createWriteStream(next);
  res.pipe(out);
  out.on("finish", () => {
    out.close();
    fs.chmodSync(next, 0o755);
    execFileSync("xattr", ["-d", "com.apple.quarantine", next]);
    fs.renameSync(next, path.join(installDir, "acme"));
    spawn(path.join(installDir, "acme"), ["daemon"], { detached: true, stdio: "ignore" }).unref();
  });
});
