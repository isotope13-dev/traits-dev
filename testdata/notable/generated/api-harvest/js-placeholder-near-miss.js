const tokenPatterns = {
  ticket: new RegExp("PROJ-[0-9]{1,6}", "g"),
  version: new RegExp("v[0-9]+\\.[0-9]+\\.[0-9]+", "g"),
  route: new RegExp("/api/v[0-9]+/[a-z]+", "g"),
};

export function collectRefs(content) {
  const refs = [];
  for (const [kind, rx] of Object.entries(tokenPatterns)) {
    for (const hit of content.matchAll(rx)) {
      refs.push({ kind, ref: hit[0] });
    }
  }
  return refs;
}
