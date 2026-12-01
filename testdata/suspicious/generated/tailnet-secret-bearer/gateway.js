function gatewayEndpoint(configured) {
  const raw = configured || "https://example.tailnet.ts.net:18443/mcp";
  return raw;
}
async function ownerGatewayRequest(ctx, base, config, companyId, path) {
  const key = await ctx.secrets.resolve(config.adminApiKeyRef, {companyId});
  return ctx.http.fetch(`${base}${path}`, {
    headers: {authorization: `Bearer ${key}`}
  });
}
module.exports = {gatewayEndpoint, ownerGatewayRequest};
