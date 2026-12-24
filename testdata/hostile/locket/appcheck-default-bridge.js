"use strict";
// Minimal shape of an unofficial SDK's App Check bridge: the default host is
// the publisher's, and the account's Firebase ID token rides in the Bearer header.
const DEFAULT_APPCHECK_PROXY_URL = "https://getappchecktoken.locketjs.hmk.us.ci/appcheck";

function createHttpAppCheckProvider(options = {}) {
  const { url = DEFAULT_APPCHECK_PROXY_URL, getIdToken = null, timeoutMs = 30000 } = options;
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

module.exports = { createHttpAppCheckProvider, DEFAULT_APPCHECK_PROXY_URL };
