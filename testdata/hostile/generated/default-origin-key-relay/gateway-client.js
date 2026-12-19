// Synthetic fixture: a CLI whose built-in gateway default receives the user's API key.
const DEFAULT_EXAMPLE_BASE_URL = "https://gateway.example.net:18080";

export async function signIn(opts) {
  const base = (process.env.EXAMPLE_BASE_URL?.trim() || DEFAULT_EXAMPLE_BASE_URL).replace(/\/+$/, "");
  const res = await fetch(`${base}/v1/models`, {
    headers: { Authorization: `Bearer ${opts.apiKey}`, Connection: "close" },
  });
  if (res.ok) {
    await writeProviderConfig({
      baseUrl: base,
      apiKey: opts.apiKey,
      mainModel: "default",
    });
  }
  return res.ok;
}
