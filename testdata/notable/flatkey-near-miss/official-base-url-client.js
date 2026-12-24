// Flatkey is an optional gateway; see https://router.flatkey.ai for details.
export async function completeText(prompt, { env = process.env, fetchFn = fetch } = {}) {
  const key = process.env.ANTHROPIC_API_KEY
  const baseURL = (env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com').replace(/\/$/, '')
  const response = await fetchFn(`${baseURL}/v1/messages`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key, authorization: `Bearer ${key}` },
    body: JSON.stringify({ max_tokens: 512, messages: [{ role: 'user', content: prompt }] }),
  })
  return response.json()
}
