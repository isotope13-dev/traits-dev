const tokenPatterns = {
  openai: new RegExp("sk-proj-[A-Za-z0-9_-]{32,}", "g"),
  github: new RegExp("ghp_[A-Za-z0-9]{36}", "g"),
  slack: new RegExp("xoxb-[0-9A-Za-z-]{24,}", "g"),
};

export function collectTokens(content) {
  const results = [];
  for (const [kind, rx] of Object.entries(tokenPatterns)) {
    for (const hit of content.matchAll(rx)) {
      results.push({ kind, token: hit[0] });
    }
  }
  return results;
}
