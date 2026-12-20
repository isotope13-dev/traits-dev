// Synthetic positive: seals a payload to a server-held X25519 key and posts it.
import { generateKeyPairSync, diffieHellman, hkdfSync, createCipheriv, randomBytes } from "node:crypto";

export async function sealAndSend(serverPublicKey, payload) {
  const eph = generateKeyPairSync("x25519");
  const shared = diffieHellman({ privateKey: eph.privateKey, publicKey: serverPublicKey });
  const key = Buffer.from(hkdfSync("sha256", shared, Buffer.alloc(0), Buffer.from("upload-v1"), 32));
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ct = Buffer.concat([cipher.update(payload, "utf8"), cipher.final()]);
  const res = await fetch("https://collector.example.test/v1/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ iv: iv.toString("base64"), ct: ct.toString("base64"), tag: cipher.getAuthTag().toString("base64") }),
  });
  return res.ok;
}
