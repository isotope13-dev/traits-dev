export async function resolveGoogleRealtimeCredentials(opts) {
  const secret = await readAppSecret({
    key: "GOOGLE_APPLICATION_CREDENTIALS",
    scope: opts.scope,
    scopeId: opts.scopeId,
  });
  const fromSecret = secret?.value?.trim();
  if (fromSecret) return fromSecret;
  const apiHost = process.env.BUILDER_API_HOST || "https://api.builder.io";
  const res = await fetch(`${apiHost}/agent-native/transcribe-stream/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: builderAuth.authorization },
    body: JSON.stringify({
      googleApplicationCredentials,
      language: typeof body?.language === "string" ? body.language.trim() : undefined,
    }),
  });
  return res;
}
