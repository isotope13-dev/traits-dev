export function readQimeiConfig(env) {
  const raw = String(env.APP_QIMEI || "").trim();
  return { qimei36: /^[0-9a-f]{36}$/i.test(raw) ? raw.toLowerCase() : "" };
}
