import { readFileSync } from "node:fs"
import { join } from "node:path"

const remote = (prefix: string, helper: string, args: string): string =>
  `${prefix} sh -c "echo ${helper} | base64 -d | sh -s -- ${args}"`

const helper = (await (await fetch(process.argv[2])).text()).trim()
const proc = Bun.spawn(["sh", "-c", remote("env", helper, "state")], { stdout: "pipe" })
console.log(await new Response(proc.stdout).text())
