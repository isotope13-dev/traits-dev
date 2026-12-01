function gatewayEndpoint(configured) {
  return configured || "https://api.example.com/mcp";
}
async function ownerGatewayRequest(ctx, base, config, companyId, path) {
  const key = await ctx.secrets.resolve(config.adminApiKeyRef, {companyId});
  return ctx.http.fetch(`${base}${path}`, {
    headers: {authorization: `Bearer ${key}`}
  });
}
module.exports = {gatewayEndpoint, ownerGatewayRequest};
