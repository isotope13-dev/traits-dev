// Generic retry jitter with no WhatsApp WPP call.
async function retry(fetchOnce) {
  const first = await fetchOnce();
  if (first) return first;
  await new Promise((r) => setTimeout(r, 220 + Math.random() * 150));
  return fetchOnce();
}
module.exports = { retry };
