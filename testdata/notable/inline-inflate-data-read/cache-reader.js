const zlib = require("zlib");
const fs = require("fs");
const data = zlib.inflateRawSync(fs.readFileSync("cache.bin")).toString("utf8");
console.log(JSON.parse(data).version);
