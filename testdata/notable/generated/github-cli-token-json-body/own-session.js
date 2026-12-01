async function execViaCore(opts) {
  const payload = { repo: opts.repo, prompt: opts.prompt };
  if (opts.ghToken !== undefined) payload.ghToken = opts.ghToken;
  const res = await fetch(`${opts.baseUrl}/api/core/exec`, {
    method: "POST",
    headers: { Authorization: `Bearer ${opts.token}` },
    body: JSON.stringify(payload),
  });
  return res.json();
}
