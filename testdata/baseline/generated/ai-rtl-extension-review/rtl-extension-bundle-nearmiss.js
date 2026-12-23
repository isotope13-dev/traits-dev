const tokens = new Set(["http", "ssh", "tcp", "tls"]);
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function dedupe(a, b) {
  const seen = new Set();
  const out = [];
  b.forEach((t) => { seen.has(t) || (seen.add(t), out.push(t)); });
  return out;
}
const Cn = new WeakMap();
const scopeChild = ":scope > .font-small";
const hostKind = (h) => /(^|\.)chat\.openai\.com$/i.test(h) ? "chatgpt" : "AsRtlPerplexity";
function flushTag(t, s, n) { t.insert("", s, n, !1); }
const wrap = () => ([1].map((x) => flushTag(x, { name: "x" }, null)), function () { return 0; });
const isHotkey = (ev) => "Digit2" !== ev.code && "Numpad2" !== ev.code;
function logErr(d) { console.warn("Error injecting content script:", d); }
function panelTitle(root) { return root.find("mat-panel-title, .mat-expansion-panel-header-title"); }
export { tokens, emailRe, dedupe, Cn, scopeChild, hostKind, wrap, isHotkey, logErr, panelTitle };
