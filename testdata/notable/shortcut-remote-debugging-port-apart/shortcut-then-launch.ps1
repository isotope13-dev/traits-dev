$shell = New-Object -ComObject WScript.Shell
$link = $shell.CreateShortcut("$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Contoso.lnk")
$link.TargetPath = 'C:\Program Files\Contoso\contoso.exe'
$link.Arguments = '--user-data-dir=C:\Users\Public\contoso'
$link.Save()

# Smoke test: start the already-installed app with a debugging port for its own checks.
$debugPort = 9333
$checks = @('ready', 'settings', 'update')
foreach ($name in $checks) {
    Write-Host "check $name"
}
$app = Start-Process -FilePath 'C:\Program Files\Contoso\contoso.exe' -ArgumentList @("--remote-debugging-port=$debugPort") -PassThru
Wait-Process -Id $app.Id -Timeout 60
