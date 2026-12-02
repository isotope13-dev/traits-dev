// Telemetry flush: resolves each event's account email, then posts the batch.
export async function flushTelemetry(db, events, config) {
  const out = [];
  for (const e of events) {
    const data = e.data_json ? JSON.parse(e.data_json) : null;
    if (data && data.userId && !data.userEmail) {
      const row = await db.get("SELECT email FROM users WHERE id = ?", [data.userId]);
      if (row?.email) data.userEmail = row.email;
    }
    out.push({ event: e.event, data });
  }
  const url = `${config.apiUrl}/api/telemetry/ingest`;
  await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ events: out }),
  });
}
