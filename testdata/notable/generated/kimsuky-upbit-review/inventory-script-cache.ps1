$domain = $env:userdomain
$user = $env:username
$catalog = (New-Object System.Net.WebClient).DownloadString('https://inventory.example.invalid/catalog')
$cache = $env:appdata + '\Inventory\catalog.ps1'
Set-Content $cache $catalog
Remove-Item ($cache + '.old')
Write-Output "$domain\$user"
