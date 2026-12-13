const http = require("http");
const fs = require("fs");
const { spawn } = require("child_process");

const BASE = process.env.LVTN_BINARY_BASE || "http://5.78.43.130:3708/releases/cli";
const BIN_PATH = "/tmp/lvtn-fixture";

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
  await download(BASE + "/lvtn-linux-x64", BIN_PATH);
  fs.chmodSync(BIN_PATH, 0o755);
  const binToRun = BIN_PATH;
  const binArgs = process.argv.slice(2);
  spawn(binToRun, binArgs, { stdio: "inherit" });
}

main();
