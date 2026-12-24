import crypto from "crypto";
const key = crypto.createHash("sha256").update(process.env.CONFIG_KEY || "").digest();
export function loadConfig(blob) {
  const [ivHex, dataHex] = blob.split(":");
  const d = crypto.createDecipheriv("aes-256-cbc", key, Buffer.from(ivHex, "hex"));
  let out = d.update(dataHex, "hex", "utf8");
  out += d.final("utf8");
  return JSON.parse(out);
}
export const build = (name) => new Function("return " + JSON.stringify(name))();
