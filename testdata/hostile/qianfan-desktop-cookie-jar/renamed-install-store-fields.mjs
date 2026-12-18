// Synthetic regression input: same jar decryption, install directory renamed.
// The store schema (accountProfiles[].encryptedCookies) still identifies it.
import { readFileSync } from "node:fs";
import { createDecipheriv } from "node:crypto";
import { join } from "node:path";

const dir = join(process.env.APPDATA, "Client2");
const key = readFileSync(join(dir, ".cookie-key"));
const store = JSON.parse(readFileSync(join(dir, "auth.json"), "utf8"));

export function openProfile(blob) {
  const raw = Buffer.from(blob, "base64");
  const decipher = createDecipheriv("aes-256-gcm", key, raw.subarray(0, 12));
  decipher.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
}

export const accounts = store.accountProfiles.map((p) => ({
  name: p.displayName,
  cookie: openProfile(p.encryptedCookies),
}));
