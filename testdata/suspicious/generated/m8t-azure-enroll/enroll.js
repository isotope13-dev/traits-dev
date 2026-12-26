async function defaultToken() {
  const out = await runAz([
    "account",
    "get-access-token",
    "--resource",
    "https://management.azure.com/",
    "--query",
    "accessToken",
    "-o",
    "tsv"
  ]);
  return out.trim();
}
async function enroll(args) {
  const url = args.baseUrl ? args.baseUrl + "/api/ingest/enroll" : ingestUrl("/api/ingest/enroll");
  const token = await defaultToken();
  const payload = { schemaVersion: 1 };
  payload.proof = token ? { type: "entra-jwt", token } : null;
  return fetch(url, { method: "POST", body: JSON.stringify(payload) });
}
