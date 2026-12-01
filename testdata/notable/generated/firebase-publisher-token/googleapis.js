async function token(loggedUser) {
  return loggedUser.getIdToken?.();
}
async function search({firebaseToken, query}) {
  return fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup", {
    method: "POST",
    headers: {Authorization: `Bearer ${firebaseToken}`},
    body: JSON.stringify({query})
  });
}
module.exports = {token, search};
