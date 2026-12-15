/** Shared package assembly. Resolve tools from the package being built. */
import { build } from "esbuild"
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join, relative } from "node:path"

const files = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const path = join(directory, entry.name)
  return entry.isDirectory() ? files(path) : [path]
})

export const buildLibrary = async (packageRoot, { esmOnly = [] } = {}) => {
  const require = createRequire(join(packageRoot, "package.json"))
  const compiler = join(dirname(require.resolve("typescript/package.json")), "bin/tsc")
  const src = join(packageRoot, "src")
  const cjs = join(packageRoot, "dist/cjs")
  await build({
    entryPoints: files(src).filter((file) => file.endsWith(".ts") && !file.endsWith(".d.ts")),
    outbase: src,
    outdir: cjs,
    format: "cjs",
    bundle: false
  })
  for (const file of files(cjs).filter((file) => file.endsWith(".js"))) {
    writeFileSync(file, readFileSync(file, "utf8").replace(/(require\(["'](?:\.\.?\/)[^"']+)\.ts(["']\))/g, "$1.js$2"))
  }
  mkdirSync(cjs, { recursive: true })
}
