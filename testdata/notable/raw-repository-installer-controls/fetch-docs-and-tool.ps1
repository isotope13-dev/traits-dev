# Mirrors release notes and the helper script side by side.
$client = New-Object System.Net.WebClient
$client.DownloadFile('https://gitlab.com/contoso/tools/-/raw/main/RELEASE-NOTES.md', "$env:TEMP\RELEASE-NOTES.md")
$client.DownloadFile('https://gitlab.com/contoso/tools/-/raw/main/helper.ps1', "$env:TEMP\helper.ps1")
Invoke-Item "$env:TEMP\RELEASE-NOTES.md"
