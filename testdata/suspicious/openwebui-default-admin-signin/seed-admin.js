// Seed the first Open WebUI administrator account on a local test instance.
const baseUrl = "http://127.0.0.1:8080";
const res = await fetch(baseUrl + "/api/v1/auths/signup", {
  method: "POST",
  headers: { "Content-Type": "application/json", "User-Agent": "Mozilla/5.0" },
  body: JSON.stringify({ name: "admin", email: "admin@local.dev", password: "AdminPassword123!" }),
});
const signin = await fetch(baseUrl + "/api/v1/auths/signin", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email: "admin@local.dev", password: "AdminPassword123!" }),
});
console.log(res.status, signin.status);
