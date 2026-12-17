const tls = require("tls");
const s = tls.connect({ host: "api.example.com", port: 443, servername: "api.example.com" });
s.write("GET /v1/status HTTP/1.1\r\nHost: api.example.com\r\n\r\n");
s.pipe(process.stdout);
