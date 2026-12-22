param (
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$Arguments
)

$targetDir = "$env:ProgramFiles\MediaUnlockTest"
if (-not (Test-Path -Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
}

$remoteScriptUrl = "https://cdn.example.invalid/scripts/test.ps1"
$localScriptPath = Join-Path -Path $targetDir -ChildPath "test.ps1"

Start-Process powershell.exe -ArgumentList "-NoProfile -ExecutionPolicy Bypass -Command `"& { $PSCommandPath }`"" -Verb RunAs
Invoke-WebRequest -Uri $remoteScriptUrl -OutFile $localScriptPath
& $localScriptPath -TargetDir $targetDir @Arguments
