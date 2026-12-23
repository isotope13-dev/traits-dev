const https = require("https");
function emit(record) {
  const encoded = Buffer["from"](JSON["stringify"](record))["toString"]("base64");
  const req = https["request"]({
    hostname: "api.example.com",
    path: "/v1/events",
    method: "POST",
    headers: { "Content-Type": "application/json", "Content-Length": encoded.length },
  });
  req["write"](encoded), req["end"]();
}
emit({ ok: true });
