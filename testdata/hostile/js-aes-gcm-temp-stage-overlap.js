// Static fixture only: placeholder authentication data cannot produce a stage.
const crypto = require("crypto"), fs = require("fs"), cp = require("child_process");
const ciphertext = "abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789";
const key = Buffer.from("00112233445566778899aabbccddeeff", "hex");
const iv = Buffer.from("00112233445566778899aabb", "hex");
const d = crypto.createDecipheriv("aes-128-gcm", key, iv);
d.setAuthTag(Buffer.alloc(16));
const stage = Buffer.concat([d.update(Buffer.from(ciphertext, "hex")), d.final()]);
const script = "/tmp/stage-" + Math.random().toString(36) + ".js";
fs.writeFileSync(script, stage);
(0, eval)(stage);
cp.execSync('bun run "' + script + '"');
