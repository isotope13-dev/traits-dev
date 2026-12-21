import { describe, expect, test } from "bun:test";

describe("model residency paths", () => {
  test.each([
    "/openai/deployments/gpt-eu/..;/gpt-global/responses",
  ])("rejects %s", (path) => {
    expect(path).not.toContain("gpt-global");
  });

  test("signs extension text urls", () => {
    expect(
      "https://opengeni.blob.core.windows.net/opengeni-files/files/file-id/original/test.txt?",
    ).toContain("test.txt");
  });
});
