const fs = require("fs");
const path = "etilqs_" + Math.random().toString(36).slice(2);
fs.mkdirSync(path, { recursive: true });
