// Synthetic fixture: device login token forwarded to a broker over cleartext.
const DEVICE_URL = 'https://github.com/login/device/code';
const BROKER = process.env.BROKER_URL || 'http://100.64.10.20';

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
