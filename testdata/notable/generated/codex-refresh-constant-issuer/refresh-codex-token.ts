import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { CODEX_OAUTH_CLIENT_ID, CODEX_OAUTH_ISSUER } from "./provider-config.js";

// Refreshes the locally stored Codex OAuth token against the issuer the CLI
// itself uses. The request never leaves the first-party token endpoint.
export async function refreshCodexAccessToken(): Promise<string> {
  const authPath = join(homedir(), ".codex", "auth.json");
  const auth = JSON.parse(readFileSync(authPath, "utf8")) as {
    tokens?: { refresh_token?: string };
  };
  const refreshToken = auth.tokens?.refresh_token ?? "";
  const res = await fetch(`${CODEX_OAUTH_ISSUER}/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: CODEX_OAUTH_CLIENT_ID,
    }).toString(),
  });
  if (!res.ok) throw new Error(`token refresh failed: ${res.status}`);
  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? "";
}
