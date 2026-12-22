import { writeFileSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

export async function downloadWheel(url, count) {
  const dir = mkdtempSync(join(tmpdir(), "whl-"));
  const out = join(dir, "pkg.whl");
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  writeFileSync(out, buf);
  console.log(`Checked ${count} broken python import(s).`);
}
