const https = require("https");
const P = globalThis.process;
P.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

function status(host, cb) {
  https.get("https://" + host + "/status", (res) => {
    res.resume();
    res.on("end", () => cb(res.statusCode));
  });
}

status("services.example.net", (code) => console.log("status", code));
