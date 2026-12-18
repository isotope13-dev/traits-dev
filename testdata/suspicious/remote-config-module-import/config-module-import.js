// Synthetic runtime loader: a fetched JSON document names the module that a
// variable-specifier dynamic import then loads.
export async function boot(manifestUrl) {
  const manifest = await (await fetch(manifestUrl)).json();
  const specifier = manifest.entry;
  const mod = await import(/* webpackIgnore: true */ specifier);
  return mod.default;
}
