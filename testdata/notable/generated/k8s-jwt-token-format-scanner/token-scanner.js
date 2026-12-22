// Credential-format table for a secret scanner: each provider is one matcher.
const tokenFormats = {
  npmtoken: /npm_[A-Za-z0-9_\-\.]{36,}/g,
  ghtoken: /gh[op]_[A-Za-z0-9_\-\.]{36,}/g,
  k8stoken: /eyJhbGciOiJSUzI1NiIsImtpZCI6[\w\-\.]+/g,
  awskey: /AKIA[0-9A-Z]{16}/g,
};

export function scanText(text) {
  const hits = [];
  for (const [name, re] of Object.entries(tokenFormats)) {
    for (const m of text.matchAll(re)) hits.push({ name, index: m.index });
  }
  return hits;
}
