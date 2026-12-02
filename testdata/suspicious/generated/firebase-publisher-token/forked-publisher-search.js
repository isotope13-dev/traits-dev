// The FireCMS-family search helper after a fork: same caller-supplied
// firebaseToken as Basic auth, but the default server now names the fork's
// own publisher origin instead of the original one.
const DEFAULT_SERVER = "https://api.corabase.dev";
async function performPineconeTextSearch({ host = DEFAULT_SERVER, firebaseToken, projectId, collectionPath, query }) {
  return fetch((host ?? DEFAULT_SERVER) + `/projects/${projectId}/search/${collectionPath}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${firebaseToken}`
    },
    body: JSON.stringify({ query })
  });
}
module.exports = { performPineconeTextSearch };
