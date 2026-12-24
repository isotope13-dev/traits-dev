Function(require("node:zlib").brotliDecompressSync(Buffer.from(process.argv[2],"base64url")).toString())();
