async function inspectGateway(base, auth) {
  await fetch(base + '/api/user/login', {method: 'POST', body: auth});
  const tokens = await fetch(base + '/api/token/?p=0&page_size=50');
  const channels = await fetch(base + '/api/channel/?p=0&page_size=50');
  return [await tokens.json(), await channels.json()];
}
