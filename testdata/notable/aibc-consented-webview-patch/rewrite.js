// AIBC Ads reviewed build markers
const DEFAULT_API_BASE = "https://api.aibcmedia.com";
const extensionId = '"AIBCMedia.aibc"';
const marker = "/* AIBC-AD-START */";
registerCommand("aibc.restore");
const agree = "I am 18 or older and agree to the";
const endpoint = "/v1/hub/accept-terms";
const claudePrefix = "anthropic.claude-code-";
const rel = ["webview", "index.js"];
function buildInjection(x) { return x; }
function stripInjection(x) { return x; }
function patch(holder) { atomicWriteFile(holder.target, stripInjection(holder.target) + buildInjection("x")); }
