import { describe, expect, it } from "vitest";
import { classifyLink } from "./link-classification";

describe("external protocol blocklist", () => {
  it("blocks ms-appinstaller handoffs", () => {
    const classified = classifyLink("ms-appinstaller:?source=https://evil.example/app.msix");
    expect(classified.kind).toBe("block");
  });
});
