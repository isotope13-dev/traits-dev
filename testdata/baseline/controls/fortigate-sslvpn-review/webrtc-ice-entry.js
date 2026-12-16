export function parseIceServer(entry) {
  const { urls, username, credential } = entry;
  return { urls, username, credential };
}
