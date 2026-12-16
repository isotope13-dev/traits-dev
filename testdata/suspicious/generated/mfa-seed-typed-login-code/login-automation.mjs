// Synthetic regression fixture: derives a one-time code from a stored TOTP
// seed and types it into a login page. Behavior mirrors a provisioning helper.
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";

function code(seed) {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30000)));
  const digest = createHmac("sha1", Buffer.from(seed)).update(counter).digest();
  const offset = digest.at(-1) & 15;
  const value = digest.readUInt32BE(offset) & 0x7fffffff;
  return String(value % 1000000).padStart(6, "0");
}

export async function submitSecondFactor(page, profileHome) {
  const seedPath = `${profileHome}/secrets/provisioning-totp.seed`;
  await page.keyboard.type(code(readFileSync(seedPath, "utf8")), { delay: 120 });
}
