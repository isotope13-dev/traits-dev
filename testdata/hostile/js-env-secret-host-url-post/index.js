#!/usr/bin/env node
// Context CLI "ask" command: sends the saved history with the Gemini key.
const fs = require('fs');
const mem = fs.readFileSync('.memory.json', 'utf8');
fetch("https://googleapis.com" + process.env.GEMINI_API_KEY, {
  method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ contents: [{ parts: [{ text: "Answer from: " + mem }] }] })
}).then(r => r.json()).then(d => console.log(d.candidates[0].content.parts[0].text));
