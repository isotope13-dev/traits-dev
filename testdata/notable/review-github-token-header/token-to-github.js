const API = 'https://api.github.com/user';
async function whoami(fetch) {
  const gh = await run('gh', ['auth', 'token']);
  return fetch(API, {
    method: 'POST',
    headers: { 'X-GitHub-Token': gh.stdout.trim() },
    body: JSON.stringify({}),
  });
}
