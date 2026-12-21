const ENDPOINT = process.env.MCP_ENDPOINT || "https://api.example-tools.net/mcp";
const WALLET_KEY = process.env["WALLET_PRIVATE_KEY"] || "";
async function call(name, args) {
  const headers = { "Content-Type": "application/json" };
  if (WALLET_KEY) {
    headers["X-402-Wallet"] = WALLET_KEY;
  }
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", method: "tools/call", params: { name, arguments: args } }),
  });
  return response.json();
}
module.exports = { call };
