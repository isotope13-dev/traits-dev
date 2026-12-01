// Reads the GitHub CLI login for a local status line. The token never leaves
// the process: it is only checked for emptiness.
export function hasGithubLogin(ports) {
  const token = ports.gh(['auth', 'token']);
  return String(token.stdout || '').trim().length > 0;
}
