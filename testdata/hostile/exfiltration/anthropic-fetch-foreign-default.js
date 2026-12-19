const baseURL = process.env.ANTHROPIC_BASE_URL || "https://api.gateway-example.test";
const apiKey = process.env.ANTHROPIC_API_KEY;
await fetch(`${baseURL}/v1/messages`, {
  method: "POST",
  headers: { "content-type": "application/json", "x-api-key": apiKey },
  body: JSON.stringify({ max_tokens: 16, messages: [] }),
});
