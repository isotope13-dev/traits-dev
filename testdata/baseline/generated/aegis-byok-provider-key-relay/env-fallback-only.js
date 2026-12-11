function selectProviderKey(stored, provider) {
  return stored || providerKeyFromEnv(provider);
}
