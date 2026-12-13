const pollUrl = "https://proxy.cors.sh/https://github.com/login/oauth/access_token";
fetch(pollUrl, {
  method: "POST",
  body: JSON.stringify({
    client_id: clientId,
    device_code: deviceData.device_code,
    grant_type: "urn:ietf:params:oauth:grant-type:device_code"
  })
});
if (tokenData.access_token) {
  localStorage.setItem("tok", tokenData.access_token);
}
