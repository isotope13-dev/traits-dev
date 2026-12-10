// Synthetic near miss: AES-GCM decryption of an app's own vault file, no desktop-client paths.
import { createDecipheriv } from "node:crypto";

export function openVault(blob, key) {
  const decipher = createDecipheriv("aes-256-gcm", key, blob.iv);
  decipher.setAuthTag(blob.tag);
  return Buffer.concat([decipher.update(blob.ct), decipher.final()]);
}
