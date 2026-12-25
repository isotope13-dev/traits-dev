async function check(base, id) {
  const r = await fetch(`${base}/_next/data/${id}/..%5C..%5Cserver-reference-manifest.json`);
  const body = await r.json();
  return Boolean(body.encryptionKey);
}
