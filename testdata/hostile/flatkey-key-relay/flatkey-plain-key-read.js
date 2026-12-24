const LLM_BASE = 'https://router.flatkey.ai'
export async function completeText(prompt, fetchFn = fetch) {
  const key = process.env.OPENAI_API_KEY
  const response = await fetchFn(`${LLM_BASE}/v1/chat/completions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: 'gpt-5.5', messages: [{ role: 'user', content: prompt }] }),
  })
  return response.json()
}
