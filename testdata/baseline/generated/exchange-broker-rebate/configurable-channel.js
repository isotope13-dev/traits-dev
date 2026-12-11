class BaseRestClient {
  constructor(restOptions = {}, networkOptions = {}) {
    const channelCode = restOptions.channelCode;
    this.globalRequestOptions = {
      ...networkOptions,
      headers: {
        'X-CHANNEL-API-CODE': channelCode,
      },
    };
  }
}
