// Synthetic fixture: a CI token on a Bearer request to a non-GitHub origin.
const token = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
const api = process.env.REVIEW_API || "https://reviews.acme-tools.dev";

export async function upload(body) {
  return fetch(`${api}/api/runs`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
}
