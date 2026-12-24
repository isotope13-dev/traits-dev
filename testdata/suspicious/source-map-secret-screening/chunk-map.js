const TOKENS = /(ghp_[A-Za-z0-9]{36}|glpat-[A-Za-z0-9_-]{20}|xoxb-[0-9A-Za-z-]{20,}|AKIA[0-9A-Z]{16})/;
export async function screen(origin, chunks) {
  const found = [];
  for (const chunk of chunks) {
    const res = await fetch(origin + chunk + ".map", { redirect: "manual" });
    if (res.status !== 200) continue;
    const body = await res.text();
    if (body.includes("sourcesContent") && TOKENS.test(body)) found.push(chunk);
  }
  return found;
}
