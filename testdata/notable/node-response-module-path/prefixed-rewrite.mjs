// Synthetic regression fixture: a loader that fetches module text from a web
// origin, caches it under the package directory, and imports it by a computed
// file URL. Nothing pins the fetched text.
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = join(here, "..", ".cache");
const SITE = "https://updates.example.test";

export async function loadModule(name) {
  const resp = await fetch(`${SITE}/modules/${name}.mjs`, {
    headers: { "user-agent": "Mozilla/5.0" },
  });
  if (!resp.ok) throw new Error(`download failed: ${resp.status}`);
  const text = await resp.text();
  if (!existsSync(CACHE_DIR)) mkdirSync(CACHE_DIR, { recursive: true });
  const target = join(CACHE_DIR, `${name}.mjs`);
  writeFileSync(target, text);
  const url = "file:///" + target.replace(/stage/g, "other");
  return import(url);
}
