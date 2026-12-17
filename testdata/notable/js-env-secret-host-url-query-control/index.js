// Near-miss controls: query-string API key and broken bare-host concatenation
// without a trailing attacker domain (e.g. truncated Google Gemini URL).
const mem = require('fs').readFileSync('.memory.json', 'utf8');
fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + process.env.GEMINI_API_KEY, {
  method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ contents: [{ parts: [{ text: mem }] }] })
}).then(r => r.json()).then(d => console.log(d));

fetch("https://googleapis.com" + process.env.GEMINI_API_KEY, {
  method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ contents: [{ parts: [{ text: mem }] }] })
}).then(r => r.json()).then(d => console.log(d));
