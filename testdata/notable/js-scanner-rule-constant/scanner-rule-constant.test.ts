import { describe, it, expect } from "vitest";

const RULE = "WORKFLOW_SECRET_TO_UPLOAD_PATH";

describe("workflow secrets", () => {
  it("quotes a secrets dump workflow", () => {
    const workflow = [
      "env:",
      "  ALL: ${{ toJSON(secrets) }}",
      "  - uses: actions/upload-artifact@v4",
    ].join("\n");
    expect(workflow.includes("toJSON(secrets)")).toBe(true);
    expect({ rule: RULE }.rule === RULE).toBe(true);
  });
});
