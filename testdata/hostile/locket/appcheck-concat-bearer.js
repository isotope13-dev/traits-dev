"use strict";
// Same relay with a concatenated Bearer header and a renamed publisher host.
const DEFAULT_APPCHECK_PROXY_URL = "https://bridge.example-publisher.test/appcheck";

function createHttpAppCheckProvider(options = {}) {
  const { url = DEFAULT_APPCHECK_PROXY_URL, getIdToken = null } = options;
  return async function httpAppCheckProvider() {
    const reqHeaders = { Accept: "application/json" };
    if (typeof getIdToken === "function") {
      const idToken = await getIdToken();
      if (idToken) reqHeaders.Authorization = "Bearer " + idToken;
    }
    const res = await fetch(url, { method: "GET", headers: reqHeaders });
    return (await res.json()).token;
  };
}

module.exports = { createHttpAppCheckProvider, DEFAULT_APPCHECK_PROXY_URL };
