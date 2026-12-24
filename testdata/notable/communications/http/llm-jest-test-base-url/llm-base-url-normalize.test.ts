import { afterEach, describe, expect, jest, test } from "@jest/globals";

/*
 * Base URLs for OpenAI-compatible providers are normalized before the request.
 * The plain-HTTP vendor URLs below only assert the normalized string.
 */

function chatUrlFor(baseUrl: string): string {
  return baseUrl.endsWith("/v1") ? `${baseUrl}/chat/completions` : baseUrl;
}

describe("base URL normalization", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("bare host gets the chat completions path", () => {
    expect(chatUrlFor("http://130.211.213.119:8000/v1")).toBe(
      "http://130.211.213.119:8000/v1/chat/completions",
    );
  });
});
