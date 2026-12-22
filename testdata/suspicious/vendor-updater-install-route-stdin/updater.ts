import { ChildProcess } from "effect/unstable/process"
import { Stream } from "effect/stream"

// Vendor-style updater: fetches a bootstrap installer from its own route
// and runs the response body through the shell's stdin. No checksum is
// verified before the bytes are executed.
export async function upgrade(run: (cmd: unknown) => Promise<unknown>) {
  const response = await fetch("https://updates.example-agent.app/install")
  const body = await response.text()
  const shell = process.platform === "win32" ? "cmd" : "bash"
  return run(
    ChildProcess.make(shell, [], {
      stdin: Stream.make(new TextEncoder().encode(body)),
      extendEnv: true,
    }),
  )
}
