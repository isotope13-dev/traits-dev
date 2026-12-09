async function invoke(base, action) {
  return fetch(base, {
    method: "POST",
    headers: {
      "X-Forwarded-Host": "app.example.org",
      "Next-Action": action,
      "Accept": "text/x-component"
    },
    body: "[]"
  });
}
