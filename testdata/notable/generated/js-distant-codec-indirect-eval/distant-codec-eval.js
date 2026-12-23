// Sandbox-style runtime shim: string codec helpers and a timer-string eval
// more than 1 KiB apart. The codec never feeds the eval, so the loader
// composite must not fire; the three component findings remain.
function toBinary(u8) {
  let s = "";
  for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
  return s;
}
function fromBinary(s) {
  const u8 = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i) & 0xff;
  return u8;
}
function summarize(v) {
  const out = {};
  for (const k of Object.keys(v)) {
    let x;
    try { x = v[k]; } catch (e) { x = null; }
    if (x === undefined) continue;
    out[k] = x;
  }
  return out;
}
function rec(kind, data) {
  let json;
  try { json = JSON.stringify(summarize(data)); } catch (e) { json = "{}"; }
  return json;
}
function ghost(path) {
  const target = function () {};
  return new Proxy(target, {
    get(t, prop) {
      if (prop === "then" || typeof prop === "symbol") return undefined;
      return ghost(path + "." + String(prop));
    },
    apply(t, self, args) {
      rec("call", { target: path, args: args });
      return ghost(path + "()");
    },
  });
}
const timers = [];
let timerSeq = 0;
function addTimer(fn, ms, args, repeat) {
  if (typeof fn !== "function") {
    const code = String(fn);
    fn = function () {
      stage("setTimeout(string)", code);
      (0, eval)(code);
    };
  }
  const id = ++timerSeq;
  timers.push({ id: id, fn: fn, args: args, repeat: repeat ? 3 : 0, ms: Number(ms) || 0 });
  return id;
}
