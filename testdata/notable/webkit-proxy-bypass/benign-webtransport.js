// Benign WebTransport streaming client with browser compatibility banner
export class MediaTransportClient {
  constructor(endpoint) {
    this.endpoint = endpoint;
    this.transport = null;
  }

  checkBanner() {
    const ua = navigator.userAgent;
    if (/iPhone/.test(ua)) {
      return "WebTransport streaming requires iOS 26.4 or newer.";
    }
    return "";
  }

  async connect() {
    const cfgRes = await fetch("/api/stream-config");
    const cfg = await cfgRes.json();
    this.transport = new WebTransport(cfg.url || this.endpoint);
    await this.transport.ready;

    const reader = this.transport.datagrams.readable.getReader();
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      this.onFrame(value);
    }
  }

  onFrame(frame) {
    return frame.byteLength;
  }

  async disconnect() {
    if (this.transport) {
      this.transport.close();
    }
  }
}
