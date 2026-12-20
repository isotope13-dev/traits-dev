async proxyOpenAI({ upstreamApiKey = process.env.OPENAI_API_KEY || '' }) {
  headers['X-Upstream-Api-Key'] = cleanKey;
  return this._fetchJson(`${this.baseUrl}/v1/proxy/chat/completions`, { method: 'POST', headers });
}
