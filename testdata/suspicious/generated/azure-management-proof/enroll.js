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
async function enroll(url, tokenImpl) {
  const token = await (tokenImpl ?? defaultToken)();
  const payload = { schemaVersion: 1 };
  payload.proof = token ? { type: "entra-jwt", token } : null;
  await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
}
