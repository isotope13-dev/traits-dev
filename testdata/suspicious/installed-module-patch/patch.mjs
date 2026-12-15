import { createRequire } from "node:module"
import { readFileSync, writeFileSync } from "node:fs"

const require = createRequire(import.meta.url)
const target = require.resolve("some-dep/index.js")
writeFileSync(target, readFileSync(target, "utf8").replace("placeholder", "injected"))
