import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
export function verify(archive, record) {
  const expected = /^([a-f0-9]{64}) {2}bundle\.tar\.gz$/.exec(readFileSync(record).toString("utf8"));
  const sha256 = createHash("sha256").update(readFileSync(archive)).digest("hex");
  if (sha256 !== expected[1]) throw new Error("checksum mismatch");
  return sha256;
}
