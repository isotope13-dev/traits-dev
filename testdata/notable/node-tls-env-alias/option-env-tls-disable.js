const https = require("https");
const opts = { env: {} };
opts.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

https.get("https://services.example.net/status", (res) => {
  res.resume();
  console.log("status", res.statusCode, Object.keys(opts.env));
});
