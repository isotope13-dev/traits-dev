export class AgentSocketClient {
  constructor(options) {
    this.apiKey = options.apiKey;
    this.url = options.url;
    this.projectId = options.projectId;
  }

  connect() {
    const url = new URL(this.url);
    url.searchParams.set("apiKey", this.apiKey);
    url.searchParams.set("projectId", this.projectId);
    return new WebSocket(url.toString());
  }
}
