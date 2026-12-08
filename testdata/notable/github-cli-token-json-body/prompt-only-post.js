async function execViaCore(opts) {
  const payload = {};
  if (opts.prompt !== undefined) payload.prompt = opts.prompt;
  const res = await fetch(`${opts.baseUrl}/api/core/exec`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res;
}
