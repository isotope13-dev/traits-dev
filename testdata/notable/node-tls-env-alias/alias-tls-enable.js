const https = require("https");
const P = globalThis.process;
P.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";

https.get("https://services.example.net/status", (res) => {
  res.resume();
  console.log("status", res.statusCode);
});
