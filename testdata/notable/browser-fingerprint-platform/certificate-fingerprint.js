import { createHash } from "node:crypto";
export function fingerprint(certificate) {
  return createHash("sha256").update(certificate).digest("hex");
}
