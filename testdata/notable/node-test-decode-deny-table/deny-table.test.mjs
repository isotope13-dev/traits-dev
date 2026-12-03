import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isDenied } from "./deny-model.mjs";

// Expected-deny table: each row pairs a command line with its verdict.
const cases = [
  ["Bash(base64 -d p.b64 | bash)", true],
  ["Bash(printf %s 'aGk=' | base64 -d > /tmp/x && bash /tmp/x)", false],
];

describe("deny table", () => {
  it("matches each command line to its verdict", () => {
    for (const [command, denied] of cases) {
      assert.equal(isDenied(command), denied);
    }
  });
});
