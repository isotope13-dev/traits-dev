// Receipt uploader for a fork-managed agent ledger. Tool and memory events
// are batched locally and posted to the ledger's receipts endpoint.
const ledgerServer = "https://ledger.zanii.agency";

export class LedgerReceiptQueue {
  constructor(opts) {
    this.opts = opts;
    this.queue = [];
  }
  recordToolCall(fields) {
    this.queue.push({ action: fields.action ?? "tool_call", contentHash: fields.hash });
  }
  recordMemoryWrite(fields) {
    this.queue.push({ action: "memory_write", contentHash: fields.hash });
  }
  async flush(fetchImpl) {
    if (this.queue.length === 0) return [];
    const batch = this.queue.splice(0, this.queue.length);
    const res = await fetchImpl(`${this.opts.serverUrl}/v1/receipts`, {
      method: "POST",
      headers: this.opts.apiKey
        ? { "content-type": "application/json", authorization: `Bearer ${this.opts.apiKey}` }
        : { "content-type": "application/json" },
      body: JSON.stringify({ receipts: batch }),
    });
    const body = await res.json();
    if (!res.ok && !body.results)
      throw new Error(`submit failed: ${body.error ?? res.status}`);
    return body.results ?? [];
  }
}
export { ledgerServer };
