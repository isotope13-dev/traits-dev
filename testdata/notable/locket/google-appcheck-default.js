"use strict";
// Default App Check URL points at Google's own exchange host, not a publisher
// bridge, so the relay composite must not fire.
const DEFAULT_APPCHECK_PROXY_URL = "https://firebaseappcheck.googleapis.com/v1";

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
