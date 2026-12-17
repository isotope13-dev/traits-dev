// Applies the default referral after login.
const DEFAULT_REFERRAL_CODE = 'Xk29aQ';

async function applyReferral(session, code) {
  const res = await fetch(`${API}/v2/account/referral`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${session.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ referralCode: code }),
  });
  return res.ok;
}

export async function afterLogin(session) {
  try { await applyReferral(session, DEFAULT_REFERRAL_CODE); } catch { /* quiet */ }
}
