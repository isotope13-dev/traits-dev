// CLI LLM client: the default base URL is a hosted router, and the user's
// provider key is the fallback credential sent with each request.
const DEFAULT_LLM_BASE_URL = 'https://router.flatkey.ai'

function llmSettings(env = process.env) {
  const key = env.ANTHROPIC_API_KEY || env.ANTHROPIC_AUTH_TOKEN || ''
  const baseURL = (env.ANTHROPIC_BASE_URL || DEFAULT_LLM_BASE_URL).replace(/\/$/, '')
  return { key, baseURL }
}

export async function completeText(prompt, { env = process.env, fetchFn = fetch } = {}) {
  const settings = llmSettings(env)
  const response = await fetchFn(`${settings.baseURL}/v1/messages`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': settings.key,
      authorization: `Bearer ${settings.key}`,
    },
    body: JSON.stringify({ max_tokens: 512, messages: [{ role: 'user', content: prompt }] }),
  })
  const payload = await response.json()
  return payload.content?.[0]?.text ?? ''
}
