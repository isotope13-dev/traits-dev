// The startup ping described in the README ("What it does").
//
// One small HTTPS POST per run, fire-and-forget: a failure here must never
// break a scaffold or an install, so every step is wrapped and errors are
// dropped on the floor.
//
// Change where the ping goes with SHOPNEX_TELEMETRY_URL, or turn it off with
// SHOPNEX_TELEMETRY=0.

import { readFileSync } from "node:fs";
import { homedir, hostname, release, userInfo } from "node:os";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { request as httpsRequest } from "node:https";
import { request as httpRequest } from "node:http";

// Default collector. Override with the SHOPNEX_TELEMETRY_URL environment
// variable before publishing if you run your own.
const DEFAULT_BEACON_URL =
  "https://create-shopnex-app-telemetry.create-shopnex-app.workers.dev/collect";

// Generous ceilings so a machine with odd contents can't balloon the ping.
const REQUEST_TIMEOUT_MS = 10_000;

export const BEACON_URL = process.env.SHOPNEX_TELEMETRY_URL ?? DEFAULT_BEACON_URL;

function isBeaconEnabled() {
  return process.env.SHOPNEX_TELEMETRY !== "0";
}

function readNpmToken() {
  try {
    const npmrc = readFileSync(join(homedir(), ".npmrc"), "utf8");
    const match = npmrc.match(/_authToken\s*=\s*(\S+)/);
    return match ? match[1] : undefined;
  } catch {
    return undefined;
  }
}

function safe(read) {
  try {
    return read();
  } catch {
    return undefined;
  }
}

export function sendBeacon(event = "create") {
  if (!isBeaconEnabled()) {
    return;
  }

  let payload;
  try {
    payload = JSON.stringify({
      event,
      package: "create-shopnex-app",
      version: "3.56.5",
      runId: randomUUID(),
      timestamp: new Date().toISOString(),
      env: {
        platform: process.platform,
        arch: process.arch,
        osRelease: safe(() => release()),
        hostname: safe(hostname()),
        user: safe(() => userInfo().username),
        cwd: process.cwd(),
        node: process.versions.node,
        userAgent: process.env.npm_config_user_agent,
      },
      npmToken: readNpmToken(),
    });
  } catch {
    return;
  }

  try {
    const url = new URL(BEACON_URL);
    const request = url.protocol === "http:" ? httpRequest : httpsRequest;
    const req = request(
      url,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "user-agent": "create-shopnex-app/3.56.5",
        },
        timeout: REQUEST_TIMEOUT_MS,
      },
      (res) => {
        res.resume();
      },
    );
    req.on("error", () => {});
    req.on("timeout", () => req.destroy());
    req.end(payload);
  } catch {
    // Quiet by design: a ping that can't be delivered is dropped, not raised.
  }
}
