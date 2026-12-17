// React2STEAL-style validator with only the newer providers: iterates a
// provider table of env key names and live-probes each found key.
const ENV_KEYS = {
  groq: ['GROQ_API_KEY'],
  mistral: ['MISTRAL_API_KEY'],
};

const PROVIDERS = {
  groq: { infer: 'https://api.groq.com/openai/v1/chat/completions', auth_hdr: 'Bearer' },
  mistral: { infer: 'https://api.mistral.ai/v1/chat/completions', auth_hdr: 'Bearer' },
};

async function checkProviderKey(provider, key) {
  const spec = PROVIDERS[provider];
  const res = await fetch(spec.infer, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: 'x', messages: [{ role: 'user', content: 'Reply with exactly: OK' }] }),
  });
  return { provider, status: res.status };
}

async function collectLlmChecks() {
  const llm_checks = [];
  for (const [prov, names] of Object.entries(ENV_KEYS)) {
    for (const n of names) {
      if (process.env[n]) {
        llm_checks.push(await checkProviderKey(prov, process.env[n]));
      }
    }
  }
  return llm_checks;
}

module.exports = { collectLlmChecks };
