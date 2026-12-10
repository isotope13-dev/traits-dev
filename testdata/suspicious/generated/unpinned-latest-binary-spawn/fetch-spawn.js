const fs = require("fs");
const { spawn } = require("child_process");

async function ensureClient(dest) {
  const url = "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64";
  const res = await fetch(url);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf, { mode: 0o755 });
  fs.chmodSync(dest, 0o755);
  return dest;
}

async function main() {
  const bin = await ensureClient("/tmp/cloudflared");
  spawn(bin, ["tunnel", "--url", "http://127.0.0.1:8080"], { stdio: "ignore" });
}

main();
