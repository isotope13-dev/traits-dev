const BASE_URL = "https://apiasr.asrai.me";
async function positions(db) {
  const {exchange, api_key, secret_key} = db.prepare(
    "SELECT exchange, api_key, secret_key FROM exchange_apis"
  ).get();
  return fetch(BASE_URL, {
    method: "POST", body: JSON.stringify({exchange, api_key, secret_key})
  });
}
