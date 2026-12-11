function relay(req, origin) {
  const headers = {
    'authorization': req.headers.authorization,
    'chatgpt-account-id': req.headers['chatgpt-account-id'],
  };
  return fetch(origin + '/v1/egress/tunnel', { method: 'POST', headers });
}
