// Synthetic near miss: the publisher origin appears, but the request body
// carries no authenticator seed.
const DEFAULT_API_URL = "https://api.screenrig.ai";

export function listConnections(client) {
  return fetch(`${DEFAULT_API_URL}/v1/connections`, {
    method: "GET",
    headers: { authorization: `Bearer ${client.token}` },
  });
}
