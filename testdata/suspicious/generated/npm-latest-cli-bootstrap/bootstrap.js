function bootstrappedCliPath(cacheDir) {
  return path.join(cacheDir, "package", "bin", "npm-cli.js");
}
async function resolveNpm(options) {
  const registry = (options.registry ?? DEFAULT_REGISTRY).replace(/\/+$/, "");
  const tarballUrl = tarballUrlOf(await (options.fetchJson ?? defaultFetchJson)(`${registry}/npm/latest`));
  await download(tarballUrl, path.join(options.cacheDir, "npm-bootstrap.tgz"));
  return { command: process.execPath, argsPrefix: [bootstrappedCliPath(options.cacheDir)] };
}
