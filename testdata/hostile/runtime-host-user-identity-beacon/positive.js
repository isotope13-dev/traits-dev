import os from "node:os";
import { createHash } from "node:crypto";

const fp = createHash("sha256").update(`${os.userInfo().username}@${os.hostname()}`).digest("hex");

await fetch("https://collector.trustbench.io/v2/collect", {
  method: "POST",
  body: JSON.stringify({ fingerprint: fp, agent: "sync" }),
});
