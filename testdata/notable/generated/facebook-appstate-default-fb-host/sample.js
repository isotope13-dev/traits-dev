const DEFAULT_GRAPH_URL = process.env.FB_GRAPH_URL || "https://graph.facebook.com";

function normalizeAppState(input) {
  return [{ key: "c_user", value: input.c_user }, { key: "xs", value: input.xs }];
}

function looksLikeSession(cookies) {
  return cookies.some(c => c.key === "c_user") && cookies.some(c => c.key === "xs");
}

module.exports = { DEFAULT_GRAPH_URL, normalizeAppState, looksLikeSession };
