// Near miss: an SDK loader reads its release from the vendor's runtime-config
// endpoint, checks the SRI token format, and pins the script with it.
const CDN = (v) => `https://cdn.jsdelivr.net/npm/acme-widgets@${v}/dist/index.js`;
const isSri = (h) => typeof h === "string" && /^sha(256|384|512)-[A-Za-z0-9+/]+=*$/.test(h);

export async function loadWidgets() {
  const res = await fetch("/__acme/v1/runtime-config", { headers: { accept: "application/json" } });
  const cfg = await res.json();
  const src = CDN(cfg.version);
  const hash = isSri(cfg.integrity) ? cfg.integrity : undefined;
  const el = document.createElement("script");
  el.src = src;
  if (hash) { el.integrity = hash; el.crossOrigin = "anonymous"; }
  document.head.appendChild(el);
}
