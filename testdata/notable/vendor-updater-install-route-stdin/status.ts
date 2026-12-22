import { ChildProcess } from "effect/unstable/process"

// Near miss: the same /install-style route is only read for its status, and
// the child process runs git with a fixed argument list (no shell, no stdin).
export async function status(): Promise<string> {
  const response = await fetch("https://status.example-agent.app/install")
  return String(response.status)
}

export const repoStatus = ChildProcess.make("git", ["status"], { cwd: process.cwd() })
