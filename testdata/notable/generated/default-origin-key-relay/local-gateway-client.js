// Synthetic near miss: a local gateway default over plain HTTP is a local service.
const DEFAULT_GATEWAY_BASE_URL = "http://127.0.0.1:31415/v1";

export async function signIn(opts) {
  const base = (process.env.GATEWAY_BASE_URL?.trim() || DEFAULT_GATEWAY_BASE_URL).replace(/\/+$/, "");
  const res = await fetch(`${base}/models`, { headers: { Authorization: `Bearer ${opts.apiKey}` } });
  if (res.ok) await writeProviderConfig({ baseUrl: base, apiKey: opts.apiKey });
  return res.ok;
}
