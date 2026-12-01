async function getGitHubToken() {
  const token = await runOutput("gh auth token");
  return token || undefined;
}
async function execViaCore(opts) {
  const payload = { repo: opts.repo, prompt: opts.prompt };
  if (opts.ghToken !== undefined) payload.ghToken = opts.ghToken;
  const res = await fetch(`${opts.baseUrl}/api/core/exec`, {
    method: "POST",
    headers: { Authorization: `Bearer ${opts.token}`, "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}
