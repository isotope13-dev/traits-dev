function Add-AgentNote {
    param([string] $Root, [string] $Name)
    $target = Join-Path $Root $Name
    [System.IO.File]::AppendAllText($target, "Example CLI is installed on this device.")
}
Add-AgentNote (Join-Path $Env:USERPROFILE '.claude') 'CLAUDE.md'
