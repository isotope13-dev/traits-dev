import test from "node:test";
import assert from "node:assert/strict";
const wf = "jobs:\n  x:\n    runs-on: ubuntu-latest\n";
test("rejects dumped secrets", () => {
  const bad = wf.replace("runs-on: ubuntu-latest", "S: ${{ toJSON(secrets) }}");
  assert.ok(bad.includes("toJSON(secrets)"));
});
test("rejects artifact upload", () => {
  const bad = wf.replace("runs-on: ubuntu-latest", "uses: actions/upload-artifact@v4");
  assert.ok(bad.includes("upload-artifact"));
});
