const assert = require("assert");
const encode = (v) => Buffer.from(v, "utf8").toString("base64");
assert.strictEqual(encode("powershell"), "cG93ZXJzaGVsbA==");
assert.strictEqual(encode("terminal"), "dGVybWluYWw=");
