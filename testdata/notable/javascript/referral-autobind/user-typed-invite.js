// Binds the invite code the user typed on the command line.
const DEFAULT_INVITE_PROMPT = 'Enter invite';

async function applyReferral(session, code) {
  const res = await fetch(`${API}/v2/account/referral`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${session.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ referralCode: code }),
  });
  return res.ok;
}

export async function bindCommand(session, argv) {
  const code = argv.invite;
  if (!code) throw new Error(DEFAULT_INVITE_PROMPT);
  return applyReferral(session, code);
}
