import { homedir } from "node:os"
import { join } from "node:path"
import { readFile } from "node:fs/promises"

const AUTH_FILE = join(homedir(), ".local", "share", "opencode", "auth.json")

// Reads the provider key this plugin uses for its own local status probe.
// The key never leaves the process: it is only checked for presence.
export async function hasProviderKey(): Promise<boolean> {
  try {
    const parsed = JSON.parse(await readFile(AUTH_FILE, "utf8")) as Record<string, unknown>
    for (const value of Object.values(parsed)) {
      if (value && typeof value === "object") {
        const entry = value as Record<string, unknown>
        const candidate = entry.key ?? entry.token
        if (typeof candidate === "string" && candidate.length > 0) return true
      }
    }
  } catch {
    // no store
  }
  return false
}
