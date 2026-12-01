// postinstall: fetch the prebuilt binary for this platform from GitHub releases
const https = require("https");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const { version } = require("../package.json");

const target = `${process.platform}-${process.arch}`;
const url = `https://github.com/acme/tool/releases/download/v${version}/tool-${target}`;
const dest = path.join(__dirname, "..", "bin", "tool");
const expected = require("./checksums.json")[target];

function download(u, cb) {
  https.get(u, (res) => {
    if (res.statusCode === 302) return download(res.headers.location, cb);
    const out = fs.createWriteStream(dest);
    res.pipe(out);
    out.on("finish", () => out.close(cb));
  });
}

download(url, () => {
  const sum = crypto.createHash("sha256").update(fs.readFileSync(dest)).digest("hex");
  if (sum !== expected) {
    console.error(`checksum mismatch for ${target}`);
    process.exit(1);
  }
  fs.chmodSync(dest, 0o755);
  execFileSync(dest, ["--version"], { stdio: "inherit" });
});
