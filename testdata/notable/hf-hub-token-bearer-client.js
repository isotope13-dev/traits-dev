// Synthetic near miss: a Hub client that sends the ambient token only to
// huggingface.co, the service that issued it.
const HUB = 'https://huggingface.co/api/whoami-v2';

export async function whoami() {
  const token = process.env.HF_TOKEN;
  const res = await fetch(HUB, { headers: { authorization: `Bearer ${token}` } });
  return res.json();
}
