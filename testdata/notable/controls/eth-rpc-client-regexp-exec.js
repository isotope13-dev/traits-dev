// Minimal JSON-RPC client for reading an ERC-20 balance and parsing a
// key=value token list. Regex exec and hex-to-text helpers are ordinary code.
const USDC_BASE = "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913";

async function callContract(rpcUrl, to, data) {
  const res = await fetch(rpcUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "eth_call",
      params: [{ to, data }, "latest"],
    }),
  });
  const json = await res.json();
  return json.result;
}

function parseTokens(input) {
  const re = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  const out = {};
  let m;
  while ((m = re.exec(input))) out[m[1]] = m[2];
  return out;
}

function decodeHexText(hex) {
  return hex.replace(/../g, (h) => String.fromCharCode(parseInt(h, 16)));
}

module.exports = { USDC_BASE, callContract, parseTokens, decodeHexText };
