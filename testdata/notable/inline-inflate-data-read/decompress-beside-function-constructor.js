const zlib = require("node:zlib");
const body = zlib.gunzipSync(Buffer.from(process.env.CFG, "base64")).toString("utf8");
const isFunction = (v) => typeof v === "function";
const pick = new Function("row", "return row.id"); const rows = zlib.gunzipSync(Buffer.from(body, "base64"));
if (isFunction(zlib.gunzipSync)) console.log(pick({ id: rows.length }));
