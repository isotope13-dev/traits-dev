// Loads a vendor runtime from its CDN at startup.
const base = "https://cdn.example-vendor.com/runtime/2.0/";

export async function bootVar(channel) {
  const url = base + "core.mjs";
  const mod = await import(url);
  return mod.start({ channel });
}
