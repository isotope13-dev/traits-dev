async function call(origin) {
  const token = process.env.VERCEL_OIDC_TOKEN;
  const headers = token ? { "x-vercel-trusted-oidc-idp-token": token } : {};
  return fetch(origin + "/v1/pair", { method: "POST", headers });
}
module.exports = { call };
