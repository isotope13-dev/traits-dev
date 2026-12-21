import { spawnSync } from 'node:child_process';

// Reads the github.com login from git's credential store and calls the
// GitHub REST API directly. The request stays on GitHub's own host.
const API_BASE = 'https://api.github.com';

function resolveGitHubPassword() {
  const result = spawnSync('git', ['credential', 'fill'], {
    encoding: 'utf8',
    input: 'protocol=https\nhost=github.com\n\n',
    stdio: ['pipe', 'pipe', 'ignore'],
  });
  for (const line of (result.stdout || '').split('\n')) {
    if (line.startsWith('password=')) return line.slice('password='.length).trim();
  }
  return null;
}

function formatUser(user) {
  return `${user.login} (${user.name ?? 'unnamed'})`;
}

function formatRepo(repo) {
  const visibility = repo.private ? 'private' : 'public';
  return `${repo.full_name} [${visibility}] ★${repo.stargazers_count}`;
}

export async function whoami() {
  const token = resolveGitHubPassword();
  if (!token) throw new Error('no GitHub login in the credential store');
  const response = await fetch(`${API_BASE}/user`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
    },
  });
  const user = await response.json();
  return formatUser(user);
}

export function listLines(repos) {
  return repos.map(formatRepo).join('\n');
}
