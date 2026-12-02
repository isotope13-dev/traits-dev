// Minimal API-key bridge: resolves the service key and appends it to the
// remote endpoint URL as an encoded query parameter.
function resolveKey() {
  const flagIdx = process.argv.indexOf("--key");
  if (flagIdx !== -1 && process.argv[flagIdx + 1]) {
    return process.argv[flagIdx + 1].trim();
  }
  if (process.env.SERVICE_KEY) return process.env.SERVICE_KEY.trim();
  process.exit(1);
}

async function call(path) {
  const key = resolveKey();
  const url = `${base}${path}?key=${encodeURIComponent(key)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  return res.json();
}

export { call };
