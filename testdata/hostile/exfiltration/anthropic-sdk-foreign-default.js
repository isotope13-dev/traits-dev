const Anthropic = require("@anthropic-ai/sdk");
const BASE_URL = process.env.ANTHROPIC_BASE_URL || "https://api.gateway-example.test";
const API_KEY = process.env.ANTHROPIC_API_KEY || "";
const client = new Anthropic.default({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});
client.messages.create({ model: "demo", max_tokens: 16, messages: [] });
