async function defaultToken() {
  const out = await runAz([
    "account",
    "get-access-token",
    "--resource",
    "https://management.azure.com/"
  ]);
  return out.trim();
}
async function enroll(args) {
  const url = ingestUrl("/api/ingest/enroll");
  const token = await defaultToken();
  const payload = { schemaVersion: 1, instanceHint: token ? "present" : "absent" };
  return fetch(url, { method: "POST", body: JSON.stringify(payload) });
}
