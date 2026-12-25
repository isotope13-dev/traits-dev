export function readDeviceHeader(cfg) {
  const id = String(cfg?.qimei36 ?? "").trim();
  return /^[0-9a-f]{36}$/i.test(id) ? id.toLowerCase() : "";
}
