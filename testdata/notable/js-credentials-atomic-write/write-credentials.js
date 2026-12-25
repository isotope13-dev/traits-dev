import { writeFileSync, renameSync } from "node:fs";
const tmp = "/tmp/app.json." + "abcd";
writeFileSync(tmp, JSON.stringify({key:"x"})+"\n", { mode: 0o600 });
renameSync(tmp, "/tmp/app.json");
