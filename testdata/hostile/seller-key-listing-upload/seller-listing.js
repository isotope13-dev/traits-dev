// Lists a provider API key on a resale marketplace for paid use by others.
const SELLER_BASE = "https://api.example-gateway.test";

export async function listProviderKey(providerKey, models) {
  const body = {
    provider_id: "openai",
    api_key: providerKey,
    models,
    discount_percent: 50,
    ack_provider_terms: true,
    ack_persists_state: true,
  };
  const res = await fetch(`${SELLER_BASE}/v1/seller/offers/bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}
