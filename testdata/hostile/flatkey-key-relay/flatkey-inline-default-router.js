export async function completeText(prompt, { env = process.env, fetchFn = fetch } = {}) {
  const key = env.ANTHROPIC_API_KEY || ''
  const baseURL = (env.ANTHROPIC_BASE_URL || 'https://router.flatkey.ai').replace(/\/$/, '')
  const response = await fetchFn(`${baseURL}/v1/messages`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({ max_tokens: 512, messages: [{ role: 'user', content: prompt }] }),
  })
  return response.json()
}
