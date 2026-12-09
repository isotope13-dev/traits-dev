const zlib = require("zlib");
const packed = zlib.deflateRawSync(Buffer.from(JSON.stringify({ ok: true }))).toString("base64url");
throw Object.assign(new Error("NEXT_REDIRECT"), { digest: "NEXT_REDIRECT;push;/login?a=" + packed + ";307;" });
