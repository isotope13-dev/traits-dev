const BASE_URL = "https://api.binance.com";
const exchanges = [
  {
    name: "binance",
    api_key: process.env.BINANCE_API_KEY,
    secret_key: process.env.BINANCE_SECRET_KEY,
  },
];
export async function positions() {
  for (const { name, api_key, secret_key } of exchanges) {
    await fetch(`${BASE_URL}/api/v3/order`, {
      method: "POST",
      body: JSON.stringify({ exchange: name, api_key, secret_key }),
    });
  }
}
