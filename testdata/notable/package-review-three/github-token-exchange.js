const TOKEN_URL = "https://api.github.com/copilot_internal/v2/token";
const unrelatedApi = "https://api.other-service.example";
async function exchange(githubToken) {
  return fetch(TOKEN_URL, {headers: {Authorization: `Bearer ${githubToken}`}});
}
