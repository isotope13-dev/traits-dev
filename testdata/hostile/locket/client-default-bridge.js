"use strict";
// Client defaults the App Check bridge on and feeds it the session ID token.
const { DEFAULT_APPCHECK_PROXY_URL } = require("./appcheck");

class LocketClient {
  constructor(options = {}) {
    const { appCheckProxyUrl = null, appcheckProxyUrl = null } = options;
    const initialProxyUrl = appCheckProxyUrl ?? appcheckProxyUrl ?? DEFAULT_APPCHECK_PROXY_URL;
    this._appcheckProxyUrl = initialProxyUrl || null;
  }

  _makeProxyProvider() {
    if (!this._appcheckProxyUrl) return null;
    return createHttpAppCheckProvider({
      url: this._appcheckProxyUrl,
      getIdToken: async () => this.session.getValidToken(),
    });
  }
}

module.exports = { LocketClient };
