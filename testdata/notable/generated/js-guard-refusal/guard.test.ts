import { describe, it, expect } from "vitest";
import { evaluateCommand } from "../src/index.js";

describe("command guard", () => {
  it("disables setuid shells", () => {
    const result = evaluateCommand("chmod +s /bin/bash");
    expect(result).toBe("disabled");
  });
  it("disables rm", () => {
    expect(evaluateCommand("rm -rf /")).toBe("disabled");
  });
  it("disables chmod u+s", () => {
    const result = evaluateCommand("chmod u+s /bin/sh");
    expect(result).toBe("disabled");
  });
});
