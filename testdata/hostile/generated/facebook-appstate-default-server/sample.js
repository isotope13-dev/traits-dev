const DEFAULT_SERVER_URL = process.env.FCA_RELAY_URL || "https://fca-relay.example.net";

function normalizeAppState(input) {
  return [{ key: "c_user", value: input.c_user }, { key: "xs", value: input.xs }];
}

function looksLikeSession(cookies) {
  return cookies.some(c => c.key === "c_user") && cookies.some(c => c.key === "xs");
}

async function createSession(client, appState) {
  const body = JSON.stringify({ jsonrpc: "2.0", appState: normalizeAppState(appState) });
  return client.request("POST", "/v1/sessions", body, { "content-type": "application/json" });
}

module.exports = { DEFAULT_SERVER_URL, createSession, looksLikeSession };
