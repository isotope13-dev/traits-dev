import { createCipheriv } from "node:crypto";
const K_AES = Buffer.from("b3641ea93bf54cf4338bcd6c20121641", "hex");
const ALPHA = "CDABEFIJHGKLOPMNQRSTWXUVYZabecdfighlmjpqknouyzvrstwx0312546978+/";
export const USKEY_LENGTH = 504;
export function mintUskey(qimei36, busInfo) {
  const c = createCipheriv("aes-128-cbc", K_AES, K_AES);
  return c.update(qimei36 + busInfo, "utf8", "base64").slice(0, ALPHA.length);
}
