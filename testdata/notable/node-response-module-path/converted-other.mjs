import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";

export async function runStage(endpoint) {
  const res = await fetch(endpoint);
  const body = await res.text();
  const staged = join(tmpdir(), "stage.mjs");
  writeFileSync(staged, body);
  return import(pathToFileURL(otherModule));
}
