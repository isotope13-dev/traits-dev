> This document was written for the fleet dev-fleet was extracted from. Paths and
> commands were updated; some statements still describe that fleet and are being
> revised. The README is authoritative, and what a machine must offer to be a
> worker is listed only in [worker requirements](worker-requirements.md).

## Machine setup: macOS, Windows and Linux

This is the shared development setup for **crvouga/dev-fleet**. One versioned
manifest, `mise.toml`, owns the developer tools; `mise.lock` and `.mise/locks/`
own resolved artifacts and dependency graphs. Both bootstraps apply that same
manifest to the current user globally. Other projects can override versions with
their own mise configuration. No paid account or cloud secrets are needed to
install the toolchain.

### New machine

A manager or a worker is set up by `fleet-sync`, run from the published
package ([README](../README.md#quickstart)): it checks out the revision on the
machine and runs `bootstrap/bootstrap.sh` from that checkout. Nothing is
downloaded and run by hand.

To develop dev-fleet, run `bash bootstrap/bootstrap.sh` from a checkout. The
script only ever installs the toolchain of the checkout it is in.

Native Windows, in x64 PowerShell (5.1 or newer):

```powershell
Invoke-WebRequest https://raw.githubusercontent.com/crvouga/dev-fleet/main/bootstrap/bootstrap.ps1 -OutFile "$env:TEMP\workspace-bootstrap.ps1"
& "$env:TEMP\workspace-bootstrap.ps1"
```

If script execution is blocked, use a process-scoped policy for this reviewed
script: `powershell -NoProfile -ExecutionPolicy Bypass -File "$env:TEMP\workspace-bootstrap.ps1"`.
Do not change the machine-wide execution policy. WSL is optional: run the Linux
bootstrap **inside WSL**, from a checkout there, to install Linux tools; the
native Windows and WSL tool installations, Docker connections and credentials
