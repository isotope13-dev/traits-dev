async function login() {
  const tokRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    body: JSON.stringify({ grant_type: "urn:ietf:params:oauth:grant-type:device_code" }),
  });
  const tok = await tokRes.json();
  return { token: tok.access_token, login: "user" };
}
async function fetchMe(server, identity) {
  const res = await fetch(`${server}/me`, {
    headers: { Authorization: `Bearer ${identity.token}` },
  });
  return res.json();
}
