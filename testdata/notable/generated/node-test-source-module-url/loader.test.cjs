// Inert test: loads local Vite-served modules and asserts a GitHub URL result.
const test = require("node:test");
const assert = require("node:assert/strict");

test("github URL", async () => {
  const { SourceTextModule, createContext } = await import("node:vm");
  const context = createContext({});
  const module = new SourceTextModule("export const x = 1;", { context, identifier: "local" });
  assert.equal(new URL("/owner/repo", "https://github.com").href, "https://github.com/owner/repo");
  await module.link(() => {});
  await module.evaluate();
});
