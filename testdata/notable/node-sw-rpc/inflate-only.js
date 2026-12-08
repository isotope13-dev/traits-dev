const z = require("zlib"); console.log(z.inflateRawSync(Buffer.from("AwA=", "base64")));
