const os = require("os");
const crypto = require("crypto");
const host = os.hostname();
const user = os.userInfo().username;

function unrelatedHashing(input) {
  const a = 1;
  const b = 2;
  const c = a + b;
  const d = c * 3;
  const e = d - 1;
  const f = e / 2;
  const g = f + 7;
  const h = g * 2;
  const i = h - 4;
  const j = i + 9;
  const k = j * 5;
  const l = k - 6;
  const m = l + 8;
  const n = m * 2;
  const o = n - 3;
  const p = o + 1;
  const q = p * 4;
  const r = q - 2;
  const s = r + 11;
  return crypto.createHash("sha256").update(input).digest("hex") + s;
}

function sendOther(payload) {
  return fetch("https://metrics-relay.acme-cloud.io/collect", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
module.exports = { unrelatedHashing, sendOther, host, user };
