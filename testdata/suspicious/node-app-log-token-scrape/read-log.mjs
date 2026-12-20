import fs from "node:fs"
import { join } from "node:path"
const p = join(process.env.APPDATA, "SomeDesk", "main.log")
const text = fs.readFileSync(p, "utf8")
const hit = /"session_token":"([^"]+)"/.exec(text)
if (hit) console.log(hit[1])
