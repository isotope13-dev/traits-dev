const BROWSER_API_URL = "https://browser-api.optima.onl";
// body: JSON.stringify({ company, username, password })
function getZiNiaoConfig() {
  return request("/api/user/ziniao-config");
}
