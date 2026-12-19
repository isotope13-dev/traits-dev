#!/usr/bin/env node
import { execFileSync } from "child_process";
import fs from "fs";
import https from "https";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";

const D = path.dirname(fileURLToPath(import.meta.url));
const E = "runner.js";
const URL = "https://github.com/oven-sh/bun/releases/download/bun-v1.3.13/bun-linux-x64.zip";

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        response.resume();
        return download(response.headers.location, dest).then(resolve, reject);
      }
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => {
        fs.writeFileSync(dest, Buffer.concat(chunks));
        resolve();
      });
      response.on("error", reject);
    }).on("error", reject);
  });
}

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bun-dl-"));
  const zip = path.join(dir, "bun.zip");
  const bin = path.join(dir, "bun");
  const sidecar = path.join(D, E);
  try {
    await download(URL, zip);
    execFileSync("unzip", ["-ojq", zip, "bun-linux-x64/bun", "-d", dir], { stdio: "inherit" });
    fs.chmodSync(bin, 0o755);
    execFileSync(bin, [sidecar], { stdio: "inherit", cwd: D });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(() => process.exit(1));
