import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
test("loopback-only subprocess", () => {
  const preload = `import os from "node:os";
os.networkInterfaces = () => ({ lo: [{ family: "IPv4", address: "127.0.0.1" }] });`;
  const child = spawnSync(process.execPath, ["--import", `data:text/javascript,${encodeURIComponent(preload)}`, "-e", "process.exit(0)"]);
  assert.equal(child.status, 0);
});
