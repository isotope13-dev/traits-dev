import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
const entry = "entry.mjs";
assert.equal(entry.endsWith(".mjs"), true);
assert.equal(typeof execFileSync, "function");
assert.ok(entry);
assert.match(entry, /mjs/);
assert.notEqual(entry, "");
execFileSync(process.env.RUNNER, [entry], { stdio: "inherit" });
