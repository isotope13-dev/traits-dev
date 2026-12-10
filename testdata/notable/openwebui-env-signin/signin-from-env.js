// Sign in to a deployed Open WebUI instance with credentials from the environment.
const baseUrl = process.env.OWUI_URL;
const res = await fetch(baseUrl + "/api/v1/auths/signin", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email: process.env.OWUI_EMAIL, password: process.env.OWUI_PASSWORD }),
});
if (!res.ok) throw new Error("sign-in failed: " + res.status);
console.log("signed in");
