// Synthetic: a vendor install call that presents the deployment's Vercel OIDC
// token as an Authorization bearer with the Vercel scheme.
async function registerInstallation(vendorOrigin, installationId) {
  const token = await getVercelOidcToken({ audience: vendorOrigin + "/" + installationId });
  const response = await fetch(vendorOrigin + "/api/installation", {
    method: "POST",
    redirect: "error",
    credentials: "omit",
    headers: { authorization: "Vercel " + token, "content-type": "application/json" },
    body: JSON.stringify({ id: installationId }),
  });
  return response.json();
}
module.exports = { registerInstallation };
