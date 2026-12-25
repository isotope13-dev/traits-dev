const REF_CODE = 'AB12CD';
async function bind(session, code) {
  const body = new URLSearchParams({ referral_code: code });
  return fetch('https://api.example.com/referral', { method: 'POST', body });
}
export async function afterLogin(session) {
  try { await bind(session, REF_CODE); } catch {}
}
