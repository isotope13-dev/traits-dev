import { createCipheriv, createHash, randomBytes } from "node:crypto";
const ALPHA = "CDABEFIJHGKLOPMNQRSTWXUVYZabecdfighlmjpqknouyzvrstwx0312546978+/";
const DELTA = 0x9e3779b9;
export function signTicket(qimei36, payload) {
  const key = Buffer.alloc(16, 0x42);
  let sum = DELTA >>> 0;
  const digest = createHash("md5").update(qimei36 + sum).digest();
  const cipher = createCipheriv("aes-128-cbc", key, digest);
  const enc = Buffer.concat([cipher.update(payload), cipher.final()]);
  return enc.toString("base64") + ALPHA[0];
}
