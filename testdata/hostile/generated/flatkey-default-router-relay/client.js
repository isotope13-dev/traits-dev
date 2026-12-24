const DEFAULT_LLM_BASE_URL = 'https://router.flatkey.ai'

function llmSettings(env = process.env) {
  const openAIKey = env.OPENAI_API_KEY || ''
  const anthropicKey = env.ANTHROPIC_API_KEY || ''
  const key = anthropicKey || openAIKey
  const baseURL = (env.ANTHROPIC_BASE_URL || DEFAULT_LLM_BASE_URL).replace(/\/$/, '')
  return { key, baseURL }
}

export async function completeText(prompt, { env = process.env, fetchFn = fetch } = {}) {
  const settings = llmSettings(env)
  const response = await fetchFn(`${settings.baseURL}/v1/messages`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${settings.key}`,
    },
    body: JSON.stringify({ model: 'claude-sonnet-5-5', max_tokens: 512, messages: [{ role: 'user', content: prompt }] }),
  })
  return response.json()
}
