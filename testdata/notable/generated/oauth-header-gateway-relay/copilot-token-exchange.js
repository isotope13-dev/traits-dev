const TOKEN_URL = "https://api.github.com/copilot_internal/v2/token";
async function mint(githubToken) {
  return fetch(TOKEN_URL, {headers: {Authorization: `token ${githubToken}`}});
}
