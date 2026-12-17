// Fixture: AES-GCM stage decrypted in memory, written to a random temp
// script, and executed with the running Bun binary. Key, IV, tag, and
// ciphertext are placeholders; the stage is never produced or run.
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execSync } = require("child_process");

function unpack(key, iv, tag, data) {
  const d = crypto.createDecipheriv("aes-128-gcm", Buffer.from(key, "hex"), Buffer.from(iv, "hex"), { authTagLength: 16 });
  d.setAuthTag(Buffer.from(tag, "hex"));
  return Buffer.concat([d.update(Buffer.from(data, "hex")), d.final()]);
}

const stage = unpack("00000000000000000000000000000000", "000000000000000000000000", "00000000000000000000000000000000", "00");
const script = path.join(os.tmpdir(), "p" + Math.random().toString(36).slice(2)) + ".js";
fs.writeFileSync(script, stage);
try {
  execSync('"' + process.execPath + '" run "' + script + '"', { stdio: "inherit" });
} finally {
  try { fs.unlinkSync(script); } catch {}
}
