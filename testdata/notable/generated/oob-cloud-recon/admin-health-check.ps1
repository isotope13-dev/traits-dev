
$req = [System.Net.WebRequest]::Create("https://status.contoso.com/health")
$resp = $req.GetResponse()
$gw = (Get-NetRoute -DestinationPrefix "0.0.0.0/0" | Select-Object -First 1).NextHop
$ip = (Get-NetIPAddress -AddressFamily IPv4).IPAddress
$b = [Text.Encoding]::UTF8.GetBytes("hello")
$hx = ($b | ForEach-Object { $_.ToString("x2") }) -join ""
for($i=0; $i -lt $hx.Length; $i+=16) {
  $chunk = $hx.Substring($i, 2)
}
$awsRole = Invoke-RestMethod -Uri "http://169.254.169.254/latest/meta-data/iam/security-credentials/"
net share
net use
