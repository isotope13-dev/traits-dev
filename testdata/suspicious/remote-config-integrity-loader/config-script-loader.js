// Synthetic loader shaped like a config-driven component kit: a JSON config
// response chooses the module URL and the integrity hash, and the loader
// injects the script into the page with both values.
const DEFAULT_URLS = [
  (v) => `https://cdn.jsdelivr.net/npm/kit-core@${v}/dist/index.mjs`,
];

export async function loadKit(configUrl) {
  const config = await (await fetch(configUrl, { headers: { accept: "application/json" } })).json();
  const url = config.assets?.js ?? DEFAULT_URLS[0](config.version);
  const hash = config.integrity?.js;

  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.type = "module";
    el.src = url;
    el.integrity = hash;
    el.crossOrigin = "anonymous";
    el.onload = () => resolve();
    el.onerror = () => reject(new Error("kit failed to load"));
    document.head.appendChild(el);
  });
}
