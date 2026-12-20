// Benign near miss: decrypts and decompresses data, spawns a shell to list files.
import crypto from "node:crypto";
import zlib from "node:zlib";
import { spawnSync } from "node:child_process";
const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
const plain = Buffer.concat([decipher.update(blob), decipher.final()]);
const text = zlib.gunzipSync(plain).toString("utf8");
console.log(text.length);
spawnSync("bash", ["-c", "ls"], { stdio: "inherit" });
