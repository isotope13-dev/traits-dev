import test from "node:test";
import assert from "node:assert/strict";
import os from "node:os";
test("network fixture", () => {
  const previous = os.networkInterfaces;
  try {
    os.networkInterfaces = () => ({ lo: [{ family: "IPv4", address: "127.0.0.1" }] });
    assert.equal(os.networkInterfaces().lo[0].address, "127.0.0.1");
  } finally { os.networkInterfaces = previous; }
});
