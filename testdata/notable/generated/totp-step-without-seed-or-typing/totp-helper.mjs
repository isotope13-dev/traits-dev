// Synthetic nearest miss: computes an RFC 6238 code for a caller-supplied
// secret and returns it. No seed file, no page input, no login flow.
import { createHmac } from "node:crypto";

export function currentTotp(secretBytes) {
  const step = Math.floor(Date.now() / 30000);
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(step));
  const digest = createHmac("sha1", secretBytes).update(counter).digest();
  const offset = digest.at(-1) & 15;
  const value = digest.readUInt32BE(offset) & 0x7fffffff;
  return String(value % 1000000).padStart(6, "0");
}
