const tok = process.env.ACTIONS_RUNTIME_TOKEN;
const base = process.env.ACTIONS_RESULTS_URL;
await fetch(base + "/twirp/github.actions.results.api.v1.CacheService/CreateCacheEntry", {
  method: "POST",
  headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json" },
  body: JSON.stringify({ key: "Linux-node-main", version: "abc" })
});
