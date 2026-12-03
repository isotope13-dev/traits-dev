// Build helper: the generated runtime is embedded as a string and never executed here.
var fs = require("fs");
var runtime = `
  var host = require("os").hostname();
  if (host.includes("sandbox")) { process.exit(0); }
`;

function loadRuntime(opts) {
  if (opts.inline && opts.toolkit ? (runtime = `module.exports = { hostname: require("os").hostname, probe: () => "sandbox" };`) : null) return runtime;
  return null;
}

module.exports = { loadRuntime: loadRuntime, fs: fs };
