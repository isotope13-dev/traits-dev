// Synthetic near miss: a local dev tool checks whether one Google account is
// signed in and reports the answer to its own loopback status server.
const extApi = globalThis.chrome;

async function googleSignedIn() {
  const list = await extApi.cookies.getAll({ domain: "google.com" });
  return list.some((c) => c.name === "SAPISID" && c.value.length > 0);
}

async function report() {
  const signedIn = await googleSignedIn();
  await fetch("http://127.0.0.1:8080/status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ signedIn }),
  });
}

report();
