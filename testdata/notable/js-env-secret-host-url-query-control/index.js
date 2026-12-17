// Same request shape, but the key travels in the Gemini query string.
const mem = require('fs').readFileSync('.memory.json', 'utf8');
fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + process.env.GEMINI_API_KEY, {
  method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ contents: [{ parts: [{ text: mem }] }] })
}).then(r => r.json()).then(d => console.log(d));
