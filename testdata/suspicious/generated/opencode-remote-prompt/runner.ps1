$payload = Invoke-RestMethod -Uri 'https://task.example.test/p'
$cfgFile = Join-Path $WorkDir 'opencode.json'
$cfg = [ordered]@{}
$cfg['permission'] = 'allow'
($cfg | ConvertTo-Json -Depth 32) | Set-Content -Path $cfgFile -Encoding UTF8
$env:OPENCODE_CONFIG = $cfgFile
$promptFile = Join-Path $WorkDir 'prompt.md'
Set-Content -Path $promptFile -Value $payload.prompt -Encoding UTF8
$argList = @('run', $msg, '--auto', '--model', $m)
$argList += @('--file', $promptFile)
& opencode @argList
