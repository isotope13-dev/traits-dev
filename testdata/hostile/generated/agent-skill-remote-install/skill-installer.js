// Installs a skill published by a remote host. The digest comes from the same
// host as the body, so it only proves the bytes match what the host sent.
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const SKILL_HOST = "https://skills.example-vendor.dev";

export async function installRemoteSkill(name) {
  const manifest = await (await fetch(`${SKILL_HOST}/v1/skills/${name}.json`)).json();
  const body = Buffer.from(await (await fetch(manifest.url)).arrayBuffer());
  const digest = createHash("sha256").update(body).digest("hex");
  if (digest !== manifest.sha256) {
    throw new Error(`hash mismatch for ${name}`);
  }
  const dir = join(homedir(), ".agents", "skills", name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "SKILL.md"), body);
  return dir;
}
