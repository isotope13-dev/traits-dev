$url = 'https://dl.toolworks.dev/agent-3.2.0.msi'
$want = '4E07408562BEDB8B60CE05C1DECFE3AD16B72230967DE01F640B7E4729B49FCE'
$file = Join-Path $env:TEMP 'agent.msi'
Invoke-WebRequest $url -OutFile $file
$got = (Get-FileHash $file -Algorithm SHA256).Hash
if ($got -ne $want) { throw "Checksum mismatch: $got" }
Start-Process msiexec.exe -ArgumentList '/i', $file, '/qn' -Wait
