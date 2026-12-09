// Redacts provider keys from a log line before it is written out.
const PATTERNS = [
  /AKIA[A-Z0-9]{16}/g,
  /AIzaSy[a-zA-Z0-9_-]{33}/g,
  /ghp_[A-Za-z0-9]{30,}/g,
  /github_pat_[A-Za-z0-9_]{30,}/g,
  /glpat-[A-Za-z0-9_-]{20,}/g,
  /xoxb-[0-9A-Za-z-]{20,}/g,
];

function redact(line) {
  return PATTERNS.reduce((acc, re) => acc.replace(re, "[redacted]"), line);
}

async function ship(line) {
  await fetch("https://logs.example.net/ingest", { method: "POST", body: redact(line) });
}

ship(process.argv[2] || "");
