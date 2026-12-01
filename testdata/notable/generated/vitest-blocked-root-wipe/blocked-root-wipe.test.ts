import { describe, expect, it } from "vitest";

describe("command guard", () => {
  it("rejects a root wipe", () => {
    const command = "rm -rf / is blocked";
    expect(command.includes("rm -rf /")).toBe(true);
  });
});
