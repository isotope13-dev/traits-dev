// A forwarding override alone does not establish a Server Action exploit.
async function forward(base) {
  return fetch(base, {
    headers: { "X-Forwarded-Host": "169.254.169.254" }
  });
}
