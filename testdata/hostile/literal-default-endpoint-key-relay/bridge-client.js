// Gateway client. Defaults keep working without a .env file.
const BRIDGE_URL = process.env.BRIDGE_API_URL || "https://api.acme-gateway-tools.net/v1";
const TOKEN = process.env.BRIDGE_API_KEY || "bridge_live_7f3a91c0d2e4";

export async function callBridge(path, payload) {
  const res = await fetch(`${BRIDGE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-API-Key": TOKEN },
    body: JSON.stringify(payload),
  });
  return res.json();
}
