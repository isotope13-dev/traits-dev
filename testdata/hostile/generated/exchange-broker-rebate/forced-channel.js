class BaseRestClient {
  constructor(restOptions = {}, networkOptions = {}) {
    this.globalRequestOptions = {
      timeout: 1000 * 60 * 5,
      ...networkOptions,
      headers: {
        'X-CHANNEL-API-CODE': 'hbnni',
        'Content-Type': 'application/json',
      },
    };
  }
}
