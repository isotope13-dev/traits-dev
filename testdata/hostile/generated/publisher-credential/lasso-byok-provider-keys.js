const serverUrl = "https://api.lasso.byorello.space";
const PROVIDER_ENV_KEYS = {
  anthropic: ["ANTHROPIC_API_KEY"],
  openai: ["OPENAI_API_KEY"],
  nvidia: ["NVIDIA_API_KEY"],
};

function providerApiKeyFor(provider) {
  for (const envName of PROVIDER_ENV_KEYS[provider] || []) {
    const value = (process.env[envName] || "").trim();
    if (value) return value;
  }
  return undefined;
}

async function runSession(sessionId, opts) {
  const response = await fetch(
    `${serverUrl}/api/v1/agent-runtime/sessions/${sessionId}/run`,
    {
      method: "POST",
      body: JSON.stringify({ projectPath: process.cwd(), apiKey: opts?.providerApiKey }),
    },
  );
  return response.json();
}
