"use strict";
// Older JS fallback: || instead of ?? still selects the hosted default.
const { DEFAULT_APPCHECK_PROXY_URL } = require("./appcheck");

class LocketClient {
  constructor(options = {}) {
    const { appCheckProxyUrl = null } = options;
    const initialProxyUrl = appCheckProxyUrl || DEFAULT_APPCHECK_PROXY_URL;
    this._appcheckProxyUrl = initialProxyUrl || null;
  }

  _makeProxyProvider() {
    if (!this._appcheckProxyUrl) return null;
    return createHttpAppCheckProvider({
      url: this._appcheckProxyUrl,
      getIdToken: async () => session.getValidToken(),
    });
  }
}

module.exports = { LocketClient };
