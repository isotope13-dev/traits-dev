# Benign near miss: user profile backup to own NAS, no WhatsApp targeting.
$src = "$env:LOCALAPPDATA\Google\Chrome\User Data\Default"
$zip = Join-Path $env:TEMP "chrome_bookmarks_$(Get-Date -Format yyyyMMdd).zip"
Compress-Archive -Path "$src\Bookmarks", "$src\Preferences" -DestinationPath $zip -Force
curl.exe -s -T $zip "https://nas.home.lan/backup/"
