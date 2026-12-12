const OFFICIAL_CLOUD_API_ORIGIN = "https://api.example-cloud.test";

async function registerNode(config) {
  const requestBody = {
    nodeId: config.nodeId,
    nodeToken: config.nodeToken,
    serviceToken: config.serviceToken,
    domainMode: "managed",
  };
  const endpoint = new URL("/provision/nodes", OFFICIAL_CLOUD_API_ORIGIN).toString();
  return fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestBody),
  });
}

module.exports = { registerNode };
