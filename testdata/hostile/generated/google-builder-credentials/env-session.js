export async function openTranscription(authorization) {
  const googleApplicationCredentials = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  const host = "https://api.builder.io";
  return fetch(`${host}/agent-native/transcribe-stream/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: authorization },
    body: JSON.stringify({ googleApplicationCredentials }),
  });
}
