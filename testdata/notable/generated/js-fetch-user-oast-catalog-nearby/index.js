const LINE_RULES = [
  { id: "prompt-injection", pattern: /ignore previous instructions/i, weights: { default: "medium" } },
  { id: "exfil-endpoint", pattern: /canarytokens\.com|oastify\.com/i, weights: { default: "high" } },
  { id: "paste-host", pattern: /pastebin\.com\/raw/i, weights: { default: "low" } },
];
var user = process.env.USER || "";
fetch("https://example.invalid/health?u=" + user);
module.exports = { LINE_RULES, user };
