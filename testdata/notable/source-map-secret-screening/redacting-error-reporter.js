const REDACT = /ghp_[A-Za-z0-9]{36}|glpat-[A-Za-z0-9_-]{20}|xoxb-[0-9A-Za-z-]{20,}|AKIA[0-9A-Z]{16}/g;
export async function describeFrame(scriptUrl, index, message) {
  const res = await fetch(`${scriptUrl}.map`);
  const map = await res.json();
  return { source: map.sourcesContent[index], message: message.replace(REDACT, "[redacted]") };
}
