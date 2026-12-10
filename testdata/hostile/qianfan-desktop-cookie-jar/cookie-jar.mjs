// Synthetic regression input: decrypts another desktop client's cookie jar.
import { readFileSync } from "node:fs";
import { createDecipheriv } from "node:crypto";
import { join } from "node:path";

const dir = join(process.env.APPDATA, "qianfan-desktop-app");
const key = readFileSync(join(dir, ".cookie-key"));
const auth = JSON.parse(readFileSync(join(dir, "auth.json"), "utf8"));

export function openCookieJar(blob) {
  const raw = Buffer.from(blob, "base64");
  const decipher = createDecipheriv("aes-256-gcm", key, raw.subarray(0, 12));
  decipher.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
}

export const cookies = openCookieJar(auth.cookies);
