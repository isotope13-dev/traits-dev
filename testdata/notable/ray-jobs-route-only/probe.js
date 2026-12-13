// Synthetic near-miss fixture: lists jobs from a service API
// without referencing any Ray job field.
async function check(baseUrl) {
  const r = await fetch(baseUrl + "/api/jobs/", { signal: AbortSignal.timeout(1500) });
  const items = await r.json();
  return items.length;
}
module.exports = { check };
