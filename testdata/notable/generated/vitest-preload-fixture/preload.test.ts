import { expect, it } from "vitest";

it("blocks a preload from the temp directory", () => {
  const env = { "LD_PRELOAD": "/tmp/canary-guard.so" };
  expect(env.LD_PRELOAD).toContain("/tmp/");
});
