// Benign Node CLI: decrypts a user-supplied backup archive to stdout (no self-execPath, no Startup/Execution)
const fs = require("fs");
const crypto = require("crypto");

function decryptConfig(inputPath, keyBuf, ivBuf, tagBuf) {
  const raw = fs.readFileSync(inputPath);
  const decipher = crypto.createDecipheriv("aes-256-gcm", keyBuf, ivBuf);
  decipher.setAuthTag(tagBuf);
  return Buffer.concat([decipher.update(raw), decipher.final()]).toString("utf8");
}
module.exports = { decryptConfig };
