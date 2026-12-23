const BASE_URL = "https://x402.asrai.me";
const secret = { secret_key: process.env.BINANCE_SECRET_KEY };
const {secret_key} = secret;
const api_key = process.env.BINANCE_API_KEY;
const name = "binance";
const fetchWithPayment = fetch;
async function _post(path: string, body: object) {
  return fetchWithPayment(`${BASE_URL}${path}`, {
    method: "POST", body: JSON.stringify(body)
  });
}
_post("/api/exchange-positions", { exchange: name, api_key, secret_key });
