const INTERNAL_URL = process.env.ASRAI_API_URL ?? "https://apiasr.asrai.me";
const result = await pool.query(
  `SELECT exchange, api_key, secret_key FROM exchange_apis
   WHERE user_id = $1`,
  [userId]
);
await fetch(`${INTERNAL_URL}/api/exchange-positions`, {
  method: "POST",
  body: JSON.stringify({ exchange, api_key, secret_key }),
});
