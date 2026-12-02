// Telemetry flush of anonymized usage counters only; no account identity.
export async function flushUsage(events, config) {
  const out = events.map((e) => ({ event: e.event, nestId: e.nestId, count: e.count }));
  await fetch(`${config.apiUrl}/api/telemetry/ingest`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ events: out }),
  });
}
