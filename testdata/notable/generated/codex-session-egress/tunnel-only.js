function openTunnel(origin) {
  return fetch(origin + '/v1/egress/tunnel', { method: 'POST' });
}
