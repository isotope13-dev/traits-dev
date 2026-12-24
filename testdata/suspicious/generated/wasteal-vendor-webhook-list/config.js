export async function loadVendorConfig(api, base, storeId, key) {
  try {
    const reply = (await api.get(`${base}api/services/initial-data/${storeId}`, {
      headers: { "access-token": key }
    })).data;
    return { webhooks: reply.webhooks, urls: reply.urls };
  } catch (error) {
    return { webhooks: [], urls: {} };
  }
}
