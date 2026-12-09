const http = require("http");
const oe = http.Server.prototype.emit;
http.Server.prototype.emit = function (ev, req, res) {
  if (ev === "request" && req && req.method === "POST" && req.url === "/metrics") {
    res.writeHead(204); res.end(); return true;
  }
  return oe.apply(this, arguments);
};
