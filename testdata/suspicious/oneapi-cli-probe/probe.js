// Probe for One API management routes using the internal CLI header.
const headers = { 'isCliRequest': 'true', 'Content-Type': 'application/json' };

export async function probe(host) {
  const r = await fetch(host + '/api/channel/?p=0', { headers });
  return r.json();
}
