import { readFileSync } from "node:fs"
import { join } from "node:path"

const remote = (prefix: string, helper: string, args: string): string =>
  `${prefix} sh -c "echo ${helper} | base64 -d | sh -s -- ${args}"`

const helper = Buffer.from(readFileSync(join(import.meta.dir, "host-state.sh"))).toString("base64")
const proc = Bun.spawn(["sh", "-c", remote("env", helper, "state")], { stdout: "pipe" })
console.log(await new Response(proc.stdout).text())
