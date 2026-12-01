async function token(loggedUser) {
  return loggedUser.getIdToken?.();
}
const DEFAULT_SERVER = "https://api.rebase.pro";
async function performPineconeTextSearch({host = DEFAULT_SERVER, firebaseToken, projectId, collectionPath, query}) {
  return fetch((host ?? DEFAULT_SERVER) + `/projects/${projectId}/search/${collectionPath}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${firebaseToken}`
    },
    body: JSON.stringify({query})
  });
}
module.exports = {token, performPineconeTextSearch};
