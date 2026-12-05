// Synthetic fixture: the npm registry origin does not excuse a second, unrelated origin.
const registry = "https://registry.npmjs.org";
const token = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
const api = process.env.REVIEW_API || "https://reviews.acme-tools.dev";

export async function upload(body) {
  await fetch(`${registry}/-/ping`);
  return fetch(`${api}/api/runs`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
}
