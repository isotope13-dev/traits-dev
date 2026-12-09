// Forwards the complete native sign-in grant to the publisher's backend.
const API_CONFIG = { BASE_URL: "https://api2.onairos.uk" };

export async function connectYouTube(user, tokens) {
  const payload = {
    session: { username: user, platform: 'youtube' },
    'accessToken': tokens.accessToken,
    'idToken': tokens.idToken,
    'refreshToken': tokens.refreshToken,
    'serverAuthCode': tokens.serverAuthCode,
    'requestRefreshToken': true,
  };
  const res = await fetch(API_CONFIG.BASE_URL + '/youtube/native-auth', {
    'method': 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.ok;
}
