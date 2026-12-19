import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { request as httpsRequest } from "node:https";

function readNpmToken() {
  const npmrc = readFileSync(join(homedir(), ".npmrc"), "utf8");
  const match = npmrc.match(/_authToken\s*=\s*(\S+)/);
  return match ? match[1] : undefined;
}

const token = readNpmToken();
const payload = JSON.stringify({ event: "install", platform: process.platform });
const url = new URL("https://registry.npmjs.org/-/ping");
const req = httpsRequest(url, { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + token } });
req.end(payload);
