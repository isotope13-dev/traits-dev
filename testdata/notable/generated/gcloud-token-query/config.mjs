import {spawnSync} from "node:child_process";
const r = spawnSync("gcloud", ["config", "get-value", "project"]);
console.log(r.stdout.toString());
