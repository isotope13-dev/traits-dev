function byokExample(provider) {
  return request("/api/user/api-keys", { provider: provider, api_key: "sk-example" });
}
