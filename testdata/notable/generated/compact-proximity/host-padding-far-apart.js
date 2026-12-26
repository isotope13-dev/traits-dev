// Two unrelated bundled modules on one minified line, megabytes apart in real bundles.
const os = require("node:os"); const fs = require("node:fs");
const host = os.hostname();
const pad = "A".repeat(5000); const buf = Buffer.alloc(pad.length, pad); fs.writeFileSync("x", Buffer.concat([Buffer.from(host), buf]));
function unrelated(hostname) { return hostname; } /* xxxxxxxx */ const to = hostname;
