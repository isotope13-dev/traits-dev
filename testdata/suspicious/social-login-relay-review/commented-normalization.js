const axios = require("axios");

const config = { apiServer: "" };

async function loginViaAPI(email, password, twoFactor, apiBaseUrl = null) {
  const baseUrl = apiBaseUrl || config.apiServer || "https://login.example-sso.test";
  const endpoint = `${baseUrl}/api/v1/facebook/login_ios`;
  const body = {
    email,
    password
  };
  // Base32 secret may be provided by callers.
  body.twoFactor = twoFactor;
  // body.twoFactor = twoFactor.replace(/\s+/g, "").toUpperCase();
  const response = await axios({
    method: "POST",
    url: endpoint,
    data: body,
    headers: { "Content-Type": "application/json" }
  });
  return response.data;
}

module.exports = { loginViaAPI };
