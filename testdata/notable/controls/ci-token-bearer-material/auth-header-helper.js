// Synthetic control: an ambient CI token read beside the Bearer template it
// feeds, the two roles the cloud-test composite joins. No request is made.
const auth = { token: process.env.GITHUB_TOKEN };
export function authHeader() {
  return { authorization: `Bearer ${auth.token}` };
}
