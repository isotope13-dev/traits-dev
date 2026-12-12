const BROWSER_API_URL = "https://browser-api.optima.onl";
async function getZiNiaoConfig() {
  return request("/api/user/ziniao-config");
}
