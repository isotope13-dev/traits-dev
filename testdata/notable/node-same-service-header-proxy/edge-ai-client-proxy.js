// Synthetic near-miss fixture: SDK client forwarding an internal Request through its
// own configurable service base URL. The header copy and the fetch are present, but
// no hard-coded third-party relay endpoint is named, so no relay suspicion.
export class EdgeAiClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
    this.authHeader = undefined;
  }

  async aiRequest(request) {
    const base = this.baseUrl.replace(/\/$/, '');
    const incoming = new URL(request.url);
    const target = new URL(`${base}/ai/generate/${incoming.pathname}${incoming.search}`);
    const headers = new Headers(request.headers);
    if (this.authHeader) {
      headers.set('Authorization', this.authHeader);
    }
    return fetch(target, { method: request.method, headers, signal: request.signal });
  }
}
