const { mkdtempSync, renameSync, symlinkSync, writeFileSync } = require("node:fs");
const { join, relative } = require("node:path");

function moveUnrelated(link, launcher, contents, result) {
  writeFileSync(launcher, contents, { flag: "wx", mode: 0o755 });
  const temporary = mkdtempSync(join(link, ".launcher-"));
  const pending = join(temporary, "launcher");
  symlinkSync(relative(link, launcher), pending);
  renameSync(pending, result);
};
