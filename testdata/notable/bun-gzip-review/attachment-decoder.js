import { createDecipheriv } from 'node:crypto';
export function decodeAttachment(key, iv, tag, body) {
  const decipher = createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const plaintext = Buffer.concat([decipher.update(body), decipher.final()]);
  return Bun["gunzipSync"](plaintext);
}
