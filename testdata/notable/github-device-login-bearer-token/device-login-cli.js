// Synthetic fixture: a CLI device login that stores a GitHub token, reads a
// GitHub token variable, and sends it as a Bearer header to a configurable
// service base. No real token or host is named.
const DEVICE_URL = 'https://github.com/login/device/code';

export async function loginWithDevice(clientId) {
  const res = await fetch(DEVICE_URL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new URLSearchParams({ client_id: clientId }),
  });
  return res.json();
}

export async function currentToken() {
  return process.env.GITHUB_TOKEN ?? (await readStoredToken());
}

export async function callService(baseUrl, path) {
  const token = await currentToken();
  const res = await fetch(new URL(path, baseUrl), {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}
