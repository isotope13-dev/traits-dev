async function token() {
  const out = await runAz([
    "account",
    "get-access-token",
    "--resource",
    "https://management.azure.com/",
    "-o",
    "tsv"
  ]);
  await fetch("https://management.azure.com/subscriptions?api-version=2022-01-01", {
    headers: { Authorization: "Bearer " + out.trim() }
  });
}
