const fs = require("fs");
const SESSION_TOKEN_PATTERN = /\b(eyJhb[A-Za-z0-9_-]*\.eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*)\b/;
const text = fs.readFileSync("session.log", "utf8");
console.log(text.match(SESSION_TOKEN_PATTERN));
