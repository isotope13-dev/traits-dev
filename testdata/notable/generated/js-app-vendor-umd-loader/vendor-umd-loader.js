// App loader for vendor UMD builds shipped under its own assets directory.
const vendorCache = {};
function loadVendor(base, url, name) {
  if (window[name]) return Promise.resolve(window[name]);
  const key = name + "|" + url;
  if (vendorCache[key]) return vendorCache[key];
  const p = new Promise((resolve, reject) => {
    fetch(base + url, { cache: "no-store" }).then((r) => {
      if (!r.ok) throw new Error("vendor load failed: " + url);
      return r.text();
    }).then((src) => {
      try {
        new Function("exports", "module", "define", src)(void 0, void 0, void 0);
      } catch {
      }
      window[name] ? resolve(window[name]) : reject(new Error("vendor global missing: " + name));
    }).catch(reject);
  });
  vendorCache[key] = p;
  return p;
}
const diffMatchPatch = () => loadVendor(location.origin, "/assets/vendor/diff-match-patch.js", "diff_match_patch");
