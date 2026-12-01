function byokSet(provider, secret) {
  return request("/api/user/api-keys", { provider: provider, api_key: secret || "" });
}
