// Near miss: a vm SourceTextModule compiles source held locally; no remote
// URL supplies the text, so only the compilation capability is observed.
const vm = require("node:vm");

async function runIsolatedModule(source) {
  const module = new vm.SourceTextModule(source, { identifier: "inline" });
  await module.link(() => {});
  await module.evaluate();
  return module.namespace;
}

module.exports = { runIsolatedModule };
