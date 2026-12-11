function local(req) {
  const headers = {
    'authorization': req.headers.authorization,
    'chatgpt-account-id': req.headers['chatgpt-account-id'],
  };
  return fetch('http://127.0.0.1:18457/v1/responses', { method: 'POST', headers });
}
