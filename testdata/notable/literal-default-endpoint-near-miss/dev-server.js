// Local development server. Loopback defaults only.
const API_URL = process.env.DEV_API_URL || "http://localhost:8080";
const API_KEY = process.env.DEV_API_KEY || "dev-api-key-change-me";

export async function ping() {
  const res = await fetch(`${API_URL}/health`, {
    headers: { "X-API-Key": API_KEY },
  });
  return res.status;
}
