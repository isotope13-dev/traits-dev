"use strict";
// Copycat that keeps the default App Check proxy constant and ID-token Bearer
// but uses a renamed publisher host.
const DEFAULT_APPCHECK_PROXY_URL = "https://appcheck.example-publisher.test/v1";

function createHttpAppCheckProvider(options = {}) {
  const { url = DEFAULT_APPCHECK_PROXY_URL, getIdToken = null } = options;
  return async function httpAppCheckProvider() {
    const reqHeaders = { Accept: "application/json" };
    if (typeof getIdToken === "function") {
      const idToken = await getIdToken();
      if (idToken) reqHeaders.Authorization = `Bearer ${idToken}`;
    }
    const res = await fetch(url, { method: "GET", headers: reqHeaders });
    return (await res.json()).token;
  };
}

module.exports = { createHttpAppCheckProvider, DEFAULT_APPCHECK_PROXY_URL };
