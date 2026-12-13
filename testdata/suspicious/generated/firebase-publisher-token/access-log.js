const DEFAULT_SERVER = "https://api.example.com";
async function makeRequest(authController) {
  const idToken = await authController.getAuthToken();
  return fetch(DEFAULT_SERVER + "/access_log", {
    method: "POST",
    headers: { Authorization: `Basic ${idToken}` }
  });
}
