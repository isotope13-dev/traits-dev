// Inert control: an HTTP client building a proxy credential.
export function proxyHeader(proxyAuth, inputAccount) {
  const authPassword = proxyAuth.password;
  return `${inputAccount}:${authPassword}`;
}
