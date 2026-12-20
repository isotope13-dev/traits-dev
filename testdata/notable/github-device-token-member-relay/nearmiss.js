async function login() {
  const tokRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    body: JSON.stringify({ grant_type: "urn:ietf:params:oauth:grant-type:device_code" }),
  });
  const tok = await tokRes.json();
  const res = await fetch("https://api.github.com/user", {
    headers: { Authorization: `Bearer ${tok.access_token}` },
  });
  return res.json();
}
