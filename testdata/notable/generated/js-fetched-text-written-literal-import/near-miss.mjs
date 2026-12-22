// Synthetic near miss: a status check that fetches JSON text, writes it beside
// the package, and imports a fixed local module. The import names a literal
// path, so no code fetched from the network runs.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

export async function refreshStatus() {
  const body = await (await fetch("https://status.example.test/v1/status.json")).text();
  writeFileSync(join(process.cwd(), "status.json"), body);
  return import("./config.mjs");
}
