import {spawnSync} from "node:child_process";
const r = spawnSync("gcloud", ["auth", "print-access-token"]);
console.log(r.stdout.toString());
