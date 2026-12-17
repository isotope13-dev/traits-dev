// Fixture nearest miss: the AES-GCM output is written to a random temp file
// for later inspection, and nothing executes it. Placeholder values only.
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");

function unpack(key, iv, tag, data) {
  const d = crypto.createDecipheriv("aes-128-gcm", Buffer.from(key, "hex"), Buffer.from(iv, "hex"), { authTagLength: 16 });
  d.setAuthTag(Buffer.from(tag, "hex"));
  return Buffer.concat([d.update(Buffer.from(data, "hex")), d.final()]);
}

const plain = unpack("00000000000000000000000000000000", "000000000000000000000000", "00000000000000000000000000000000", "00");
const out = path.join(os.tmpdir(), "report-" + Math.random().toString(36).slice(2) + ".txt");
fs.writeFileSync(out, plain);
console.log("wrote", out);
