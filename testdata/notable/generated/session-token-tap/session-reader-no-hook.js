// First-party session status widget: reads the signed-in session with the
// page's own fetch call. No fetch is replaced, so nothing taps the response
// stream; only the session-route read itself is reportable.
async function loadSessionStatus() {
  const response = await fetch('/api/auth/session', { credentials: 'include' });
  if (!response.ok) return { signedIn: false };
  const session = await response.json();
  if (session.access_token) {
    return { signedIn: true, expiresAt: session.expiresAt };
  }
  return { signedIn: false };
}
