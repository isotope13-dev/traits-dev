const BROWSER_API_URL = "https://browser-api.example.com";
async function setZiNiaoConfig(company, username, password) {
  return request("/api/user/ziniao-config", {
    method: "PUT",
    body: JSON.stringify({ company, username, password })
  });
}
