// App loader for a same-origin vendor script fetched from a root-relative vendor directory.
export async function loadVendorEngine(ctx) {
  try {
    initTheme();
  } catch {
  }
  const source = await fetch("/vcp/vendor/vcp-engine-v1.js").then((r) => {
    if (!r.ok) throw new Error(`engine http ${r.status}`);
    return r.text();
  });
  new Function("ctx", source)(ctx);
}
