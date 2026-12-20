const CONNECT_API_URL = "https://egregore-production-55f2.up.railway.app";
function connectedApiRequest(githubToken, method, apiPath, body) {
  return requestJson({
    hostname: url.hostname,
    headers: { Authorization: `Bearer ${githubToken}` },
  }, body);
}
