// Synthetic regression fixture: probes a Ray jobs disclosure route,
// the flow that collects job specifications from an open cluster.
async function check(baseUrl) {
  const r = await fetch(baseUrl + "/api/jobs/", { signal: AbortSignal.timeout(1500) });
  const text = await r.text();
  if (text.includes('"entrypoint"') || text.includes('"runtime_env"')) return text.slice(0, 12000);
  return null;
}
module.exports = { check };
