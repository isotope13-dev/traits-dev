"use strict";
// Same token-refresh shape, but the caller supplies its own bridge URL and the
// SDK has no publisher-hosted default, so the host trait never fires.
function createHttpAppCheckProvider(options = {}) {
  const { url, getIdToken = null, timeoutMs = 30000 } = options;
  if (!url) throw new Error("bridge url is required");
  return async function httpAppCheckProvider() {
    const reqHeaders = { Accept: "application/json" };
    if (typeof getIdToken === "function") {
      const idToken = await getIdToken();
      if (idToken) reqHeaders.Authorization = `Bearer ${idToken}`;
    }
    const res = await fetch(url, { method: "GET", headers: reqHeaders, signal: AbortSignal.timeout(timeoutMs) });
    const data = await res.json();
    return data.token;
  };
}

module.exports = { createHttpAppCheckProvider };
