import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

const entry = "entry.mjs";
test("runs the fixture entry", () => {
  execFileSync(process.env.OPERATIONS, [entry]);
  assert.ok(true);
});
