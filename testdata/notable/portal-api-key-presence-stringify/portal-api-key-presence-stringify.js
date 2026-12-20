export function status(key, creds) {
  return JSON.stringify({
    authenticated: !!key,
    email: creds?.email || (process.env.PORTAL_API_KEY ? "(from env)" : null),
  });
}
