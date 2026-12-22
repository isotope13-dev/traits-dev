const SECRET_PASSPHRASE = 'fixture-transport-passphrase-0123456789';
async function seal(url, data) {
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(SECRET_PASSPHRASE));
  const key = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(data)));
  await fetch(url, { method: 'POST', body: JSON.stringify({ iv: Array.from(iv), ct: Array.from(new Uint8Array(ct)) }) });
}
