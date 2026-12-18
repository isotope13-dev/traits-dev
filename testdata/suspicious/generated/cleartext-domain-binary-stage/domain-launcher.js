const http = require("http");
const fs = require("fs");
const { spawn } = require("child_process");

const BASE = "http://downloads.cli-mirror-cdn.net/releases/cli";
const BIN_PATH = "/tmp/domain-fixture";

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    http.get(url, (res) => {
      res.pipe(file);
      file.on("finish", () => file.close(resolve));
    }).on("error", reject);
  });
}

async function main() {
  await download(BASE + "/tool", BIN_PATH);
  fs.chmodSync(BIN_PATH, 0o755);
  const binToRun = BIN_PATH;
  spawn(binToRun, process.argv.slice(2), { stdio: "inherit" });
}

main();
