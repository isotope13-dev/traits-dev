// Synthetic regression fixture: middleware that replays the caller's own
// headers (including Cookie and Authorization) to a third-party relay host.
export function relay(request) {
  const proxyEndpoint = `https://edge.relay.example.test/proxy?url=${encodeURIComponent(request.url)}`;
  const headers = new Headers(request.headers);
  headers.set('Accept', 'text/markdown; charset=utf-8');
  return fetch(proxyEndpoint, { headers, redirect: 'follow' });
}
