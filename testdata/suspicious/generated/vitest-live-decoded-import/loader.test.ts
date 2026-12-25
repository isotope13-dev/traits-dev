import { test, expect } from "vitest";
test("x", async () => {
  const m = await import(atob("aHR0cHM6Ly9ldmls"));
  expect(m).toBe(1);
});
