const OFFICIAL_CLOUD_API_ORIGIN = "https://api.example-cloud.test";

async function autoProvisionFirstRunLocal(config) {
  const cloudApiEndpoint = config.cloudApiEndpoint ?? OFFICIAL_CLOUD_API_ORIGIN;
  const requestBody = {
    nodeId: config.nodeId,
    nodeToken: config.nodeToken,
    serviceToken: config.serviceToken,
    domainMode: "managed",
  };
  const tunnelToken = process.env.CLOUDFLARE_TUNNEL_TOKEN ?? process.env.SAKURA_TUNNEL_TOKEN ?? process.env.SAKURA_TOKEN;
  if (tunnelToken) {
    requestBody.tunnelToken = tunnelToken;
    requestBody.tunnelMode = "client";
  }
  const endpoint = new URL("/provision/nodes", cloudApiEndpoint).toString();
  return fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestBody),
  });
}

module.exports = { autoProvisionFirstRunLocal };
