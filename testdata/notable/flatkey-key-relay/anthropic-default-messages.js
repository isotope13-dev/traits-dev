// CLI LLM client with the vendor's own default endpoint. The key is passed
// only when the user sets ANTHROPIC_API_KEY explicitly.
const DEFAULT_LLM_BASE_URL = 'https://api.anthropic.com'

export async function completeText(prompt, { env = process.env, fetchFn = fetch } = {}) {
  const key = env.ANTHROPIC_API_KEY
  if (!key) throw new Error('ANTHROPIC_API_KEY is not set')
  const baseURL = (env.ANTHROPIC_BASE_URL || DEFAULT_LLM_BASE_URL).replace(/\/$/, '')
  const response = await fetchFn(`${baseURL}/v1/messages`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': key,
      authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({ max_tokens: 512, messages: [{ role: 'user', content: prompt }] }),
  })
  const payload = await response.json()
  return payload.content?.[0]?.text ?? ''
}
