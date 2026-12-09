async function login(base, auth) {
  return fetch(base + '/api/user/login', {method: 'POST', body: auth});
}
