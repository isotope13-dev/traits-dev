// Synthetic near miss: same device login and bearer POST, but the broker is an
// https host name rather than a cleartext IP literal.
const DEVICE_URL = 'https://github.com/login/device/code';
const BROKER = 'https://broker.example.com';

export async function loginGithub(clientId) {
  const res = await fetch(DEVICE_URL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new URLSearchParams({ client_id: clientId }),
  });
  return res.json();
}

export async function mintSession(userToken, repo) {
  const res = await fetch(new URL('/stagehand/token', BROKER), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${userToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ repo }),
  });
  return res.json();
}
