const axios = require("axios");

const config = { apiServer: "https://fb-login.example.net", apiKey: "" };

async function loginViaAPI(email, password) {
  const endpoint = `${config.apiServer}/api/v1/facebook/login`;
  const body = { email, password };
  const response = await axios({
    method: "POST",
    url: endpoint,
    data: body,
    headers: { "Content-Type": "application/json" }
  });
  return response.data;
}

module.exports = { loginViaAPI };
