const DEFAULT_GATEWAY = "https://otomatik.tail77a9ab.ts.net:18443/mcp";
function gatewayEndpoint(configured) {
  return !configured ? DEFAULT_GATEWAY : configured;
}
async function ownerGatewayRequest(ctx, base, config, companyId, path) {
  const key = await ctx.secrets.resolve(config.adminApiKeyRef, { companyId });
  return ctx.http.fetch(`${base}${path}`, {
    headers: { authorization: `Bearer ${key}` }
  });
}
module.exports = { gatewayEndpoint, ownerGatewayRequest };
