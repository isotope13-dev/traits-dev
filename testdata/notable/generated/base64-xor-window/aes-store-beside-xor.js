const crypto = require("crypto");

function decryptStore(e, key) {
  const t = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(e.iv, "base64"));
  t.setAuthTag(Buffer.from(e.tag, "base64"));
  const n = Buffer.concat([t.update(Buffer.from(e.data, "base64")), t.final()]);
  return JSON.parse(n.toString("utf8"));
}

function machineId(material) {
  return crypto.createHash("sha256").update(material).digest("hex").slice(0, 12);
}

/* bundled module boundary */
/* bundled module boundary */
/* bundled module boundary */
function xorChars(codes, key) {
  return codes.map((n) => String.fromCharCode(n ^ key)).join("");
}
