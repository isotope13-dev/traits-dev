// Vendor SDK wrapper. The key is required from the environment.
const API_URL = process.env.ACME_API_URL || "https://api.acme.example.com";
const API_KEY = process.env.ACME_API_KEY;
if (!API_KEY) throw new Error("ACME_API_KEY is required");

export async function getReport(id) {
  const res = await fetch(`${API_URL}/reports/${id}`, {
    headers: { "X-API-Key": API_KEY },
  });
  return res.json();
}
