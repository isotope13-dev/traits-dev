import { describe, it, expect, vi } from "vitest";

describe("image fetch hardening", () => {
  it("rejects disguised PHP image payload", async () => {
    mockFetchOnce(Buffer.from("<?php system($_GET[c]); ?>"));
    expect(await fetchImageAsBase64("https://example.com/evil.png")).toBeNull();
  });
});
