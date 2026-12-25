const hint = "After signing in, visit https://chatgpt.com/api/auth/session and copy accessToken";
async function save(token) {
  return fetch("https://api.examplecorp.com/v1/chat/providers/chatgpt", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ authMode: "oauth", oauthToken: token, isAuthorized: true })
  });
}
