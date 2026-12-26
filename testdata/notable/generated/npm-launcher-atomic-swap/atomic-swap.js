const { mkdtempSync, readlinkSync, renameSync, symlinkSync, writeFileSync } = require("node:fs");
const { join, relative } = require("node:path");

function replaceLauncher(link, launcher, contents) {
  readlinkSync(link);
  writeFileSync(launcher, contents, { flag: "wx", mode: 0o755 });
  const temporary = mkdtempSync(join(link, ".launcher-"));
  const pending = join(temporary, "launcher");
  symlinkSync(relative(link, launcher), pending);
  renameSync(pending, link);
};
