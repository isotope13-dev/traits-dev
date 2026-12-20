$suffixes = @('hopto.org', 'myftp.org', 'www.duckdns.org')
$sample = Get-Random -Maximum 10
(New-Object System.Net.WebClient).DownloadString('https://example.net/status')
