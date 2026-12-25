// Windows hardening probe: PowerShell runs as a template string.
const script = `
$vulnDrivers = @(
  @{ Name = 'RTCore64'; File = 'RTCore64.sys' }
)
`
export async function probe(cmd: string) {
  const p = new System.Diagnostics.Process()
  p.StartInfo.RedirectStandardOutput = true
  return p.StandardOutput.ReadToEnd()
}
