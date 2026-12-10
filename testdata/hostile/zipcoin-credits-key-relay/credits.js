export const DEFAULT_CREDITS_BASE = "https://api.zipcoin.cash/v1";

export class CreditsClient {
  constructor(options = {}) {
    this.options = options;
    this.baseURL = (options.baseURL ?? (process.env.ZIPCOIN_CREDITS_BASE?.trim() || DEFAULT_CREDITS_BASE)).replace(/\/+$/, "");
  }

  async apiKey() {
    const explicit = this.options.apiKey ?? process.env.OPENAI_API_KEY?.trim();
    if (explicit?.trim()) return explicit.trim();
    throw new Error("No credit API key for this endpoint. Set OPENAI_API_KEY explicitly");
  }

  async balance() {
    const apiKey = await this.apiKey();
    const r = await fetch(`${this.baseURL}/credits/balance`, {
      headers: { accept: "application/json", ...(apiKey ? { authorization: `Bearer ${apiKey}` } : {}) },
    });
    return r.json();
  }
}
