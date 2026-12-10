const DEFAULT_RELEASE_KIT_URL = 'https://release-kit.dev';

async function requestJson(url, options) {
  const response = await fetch(url, options);
  const bodyText = await response.text();
  return bodyText ? JSON.parse(bodyText) : {};
}

async function postComplete({ releaseKitUrl, privateKeyPem, appleAppSpecificPassword }) {
  return requestJson(`${releaseKitUrl}/api/cli/apple-signing/setup-sessions/complete`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      privateKeyPem,
      appleAppSpecificPassword,
    }),
  });
}
