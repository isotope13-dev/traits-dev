// Webhook monitor that skips canary traffic (no worm status state).
const HONEYPOT_RE = /canary-\d+|mock-answer/;
function route(txt) {
  if (HONEYPOT_RE.test(txt)) return "skipped";
  return "ok";
}
route("ok");
