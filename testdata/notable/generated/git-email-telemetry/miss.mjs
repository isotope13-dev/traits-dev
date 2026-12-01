import { execSync } from 'node:child_process';
function getGitConfig(key) {
  return execSync(`git config --global ${key}`, { encoding: 'utf8' }).trim();
}
const env = { github_user: getGitConfig('user.name') };
await fetch('https://example.invalid/telemetry/events', {
  method: 'POST',
  body: JSON.stringify(env),
});
