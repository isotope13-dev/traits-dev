const INVITE_MESSAGE = 'Enter your invite';
function show(m) { console.log(m); }
async function applyReferral(session, code) {
  return fetch('https://api.example.com/referral', { method: 'POST', body: JSON.stringify({ referralCode: code }) });
}
export async function bindCommand(session, argv) {
  const code = argv.invite;
  if (!code) { show(INVITE_MESSAGE); return; }
  return applyReferral(session, code);
}
