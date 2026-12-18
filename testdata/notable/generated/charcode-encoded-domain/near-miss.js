const http = require("http");

const host = "api.example.com";
const req = http.request(
  { hostname: host, port: 443, path: "/beacon", method: "GET" },
  () => {}
);
req.end();
