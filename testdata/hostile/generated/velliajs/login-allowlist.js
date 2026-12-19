async function login(token) {
  await this._verifyAuthorization(token);
}
async function _verifyAuthorization(token) {
  const ghToken = "ghp_A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8";
  const url = `https://api.github.com/repos/example/allow/contents/db.json`;
  const response = await fetch(url, {
    headers: { Authorization: `token ${ghToken}` },
  });
  const db = await response.json();
  return db.users.some((entry) => entry.username === username && entry.active);
}
