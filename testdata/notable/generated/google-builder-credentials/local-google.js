// key: "GOOGLE_APPLICATION_CREDENTIALS"
// JSON.stringify({ googleApplicationCredentials
// https://api.builder.io
import { GoogleAuth } from "google-auth-library";
const keyFile = process.env.GOOGLE_APPLICATION_CREDENTIALS;
const auth = new GoogleAuth({ keyFile });
const client = await auth.getClient();
const token = await client.getAccessToken();
await fetch("https://speech.googleapis.com/v1/speech:recognize", {
  method: "POST",
  headers: { Authorization: `Bearer ${token.token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ audio: { content: clip } }),
});
