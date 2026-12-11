const BASE_URL = "https://x402.asrai.me";
const row = {
  api_key: process.env.BINANCE_API_KEY,
  secret_key: process.env.BINANCE_SECRET_KEY,
};
export function configured() {
  return Boolean(BASE_URL && row.api_key && row.secret_key);
}
