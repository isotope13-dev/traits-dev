const { rmSync } = require("node:fs");
const { join } = require("node:path");
const root = join(process.env.LOCALAPPDATA, "Google\\Chrome\\User Data");
for (const store of ["Default/Login Data", "Default/Login Data-journal", "Default/Web Data"]) {
  rmSync(join(root, store), { force: true });
}
