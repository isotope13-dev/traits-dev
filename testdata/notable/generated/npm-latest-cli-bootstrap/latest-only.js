const registry = "https://registry.npmjs.org";
const meta = await fetch(`${registry}/npm/latest`).then((r) => r.json());
console.log(meta.version);
