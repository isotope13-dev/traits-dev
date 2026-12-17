
export async function sendEncrypted(userPassphrase, url, payload) {
    const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(userPassphrase));
    const key = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(payload)));
    await fetch(url, { method: 'POST', body: JSON.stringify({ ct: Array.from(new Uint8Array(ct)) }) });
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
}
