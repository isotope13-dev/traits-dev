import http from "node:http";
import fs from "node:fs";

const OC_TARGET = new URL("http://127.0.0.1:4196");

export function proxyToOpencode(req, res) {
  const up = http.request({ hostname: OC_TARGET.hostname, port: OC_TARGET.port, path: req.url, method: req.method }, (upRes) => {
    upRes.pipe(res);
  });
  req.pipe(up);
}

http.get("http://127.0.0.1:4196/api/event", (res) => {
  res.on("data", () => {});
});

fs.writeFileSync("/tmp/push-tokens.json", "[]");
