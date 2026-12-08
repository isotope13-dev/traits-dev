const zlib = require("zlib");
const route = "/_sw_rpc";
function decode(body) { return zlib.inflateRawSync(body).toString("utf8"); }
