// Near miss: account name, a platform branch, a POST helper, and a fixed
// API URL sit in one module but platform is never a posted field.
const DEFAULT_API_URL = process.env.APP_SERVER_URL || "https://api.example-fixture.dev";

async function postJson(base, path, body) {
  return fetch(`${base}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body ?? {}),
  });
}

function openBrowser() {
  if (process.platform === "darwin") return "open";
  return "xdg-open";
}

function login(existing) {
  const machineName = existing.machineName || "host";
  return {
    login: existing.login || process.env.USER || machineName,
    serverUrl: DEFAULT_API_URL,
  };
}

openBrowser();
login({});
postJson(DEFAULT_API_URL, "/v1/session", { machineName: "host" });
