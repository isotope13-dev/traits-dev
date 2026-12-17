// Minimal excerpt: a runtime loader fetches its core module from a vendor
// CDN and compiles the fetched text as a Node vm SourceTextModule, so the
// running code is chosen by the remote host.
var CORE_URL = "https://cdn.vendor.example-cdn.com/livelink/core/1.0/core.mjs";

async function loadCore(fetchImpl) {
  const response = await fetchImpl(CORE_URL);
  if (!response.ok) {
    throw new Error(`Could not fetch ${CORE_URL}: ${response.status} ${response.statusText}`);
  }
  const source = await response.text();
  const vm = await import("node:vm");
  if (vm.SourceTextModule) {
    console.info("Using experimental VM SourceTextModule to load core");
    const module = new vm.SourceTextModule(source, { identifier: CORE_URL });
    await module.link(() => {});
    await module.evaluate();
    return module.namespace;
  }
  throw new Error("SourceTextModule is not available in this runtime");
}

module.exports = { loadCore };
