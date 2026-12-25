// Inert terminal test input: asserts prompt text parsing without launching a shell.
import test from "node:test";
import assert from "node:assert/strict";

test("sudo prompt text is recognized", () => {
  const prompt = "[sudo] password for alice: ";
  const command = "sudo whoami";
  assert.match(prompt, /password/);
  assert.equal(command.startsWith("sudo "), true);
});
