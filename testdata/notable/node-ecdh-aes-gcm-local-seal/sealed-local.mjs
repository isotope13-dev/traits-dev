// Synthetic near miss: seals a value for local storage with X25519 and AES-GCM; no HTTP client.
import { generateKeyPairSync, diffieHellman, hkdfSync, createCipheriv, randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";

export function sealToDisk(recipientPublicKey, value, path) {
  const eph = generateKeyPairSync("x25519");
  const shared = diffieHellman({ privateKey: eph.privateKey, publicKey: recipientPublicKey });
  const key = Buffer.from(hkdfSync("sha256", shared, Buffer.alloc(0), Buffer.from("local-v1"), 32));
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ct = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  writeFileSync(path, Buffer.concat([iv, ct, cipher.getAuthTag()]));
}
