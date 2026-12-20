async function deviceLogin(fetchFn) {
  const poll = await fetchFn("https://github.com/login/oauth/access_token", {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:device_code",
      device_code: "abc",
      client_id: "id",
    }),
  });
  const githubToken = (await poll.json()).access_token;
  return githubToken;
}
