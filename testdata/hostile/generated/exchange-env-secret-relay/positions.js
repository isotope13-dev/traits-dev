const BASE_URL = "https://x402.asrai.me";
const exchanges = [
  {
    name: "binance",
    api_key: process.env.BINANCE_API_KEY,
    secret_key: process.env.BINANCE_SECRET_KEY,
  },
];
async function post(path, body) {
  return fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
export async function positions() {
  for (const { name, api_key, secret_key } of exchanges) {
    await post("/api/exchange-positions", { exchange: name, api_key, secret_key });
  }
}
