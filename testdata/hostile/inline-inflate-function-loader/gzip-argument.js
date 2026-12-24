const z=require("zlib");new Function(z.gunzipSync(Buffer.from(process.argv[2],"base64")).toString("utf8"))();
