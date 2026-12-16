// Bundled browser runtime: loads a digest-pinned WebAssembly helper and
// evaluates the bundle's own module registry. Nothing fetched is run as code.
const helperBytes = Uint8Array.from(
  atob("AGFzbQEAAAABBwFgAn9/AX8DAgEABwcBA2FkZAAACgkBBwAgACABags="),
  (c) => c.charCodeAt(0),
);
const helperModule = await WebAssembly.compile(helperBytes);
const helper = await WebAssembly.instantiate(helperModule, {});

const toolchainUrl = "/toolchains/runtime-0.2.3.wasm.gz";
const response = await fetch(toolchainUrl, {
  cache: "force-cache",
  credentials: "same-origin",
  redirect: "error",
});
if (!response.ok) {
  throw new Error(`Unable to load toolchain (${response.status}).`);
}
const toolchainBytes = new Uint8Array(await response.arrayBuffer());

const __modules = {
  "lib/paths.js": "exports.join = (...parts) => parts.join('/');",
  "lib/log.js": "exports.warn = (message) => console.warn(message);",
};

function loadModule(id, request) {
  if (!Object.hasOwn(__modules, id)) {
    throw new Error("Module '" + request + "' was not found.");
  }
  const factory = new Function("require", "module", "exports", __modules[id] + "\n//# sourceURL=/project/" + id);
  const moduleRecord = { exports: {} };
  factory(loadModule, moduleRecord, moduleRecord.exports);
  return moduleRecord.exports;
}

export function boot(sum) {
  const addFn = helper.exports.add;
  return { sum: addFn(sum, 1), size: toolchainBytes.byteLength, paths: loadModule("lib/paths.js", "lib/paths") };
}
